import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Autocomplete,
  Button,
  CommandPalette,
  DatePicker,
  Dropdown,
  MenuItem,
  Modal,
  MultiSelect,
  Popover,
  Tooltip,
} from '../index';

const people = [
  { value: 'ada', label: 'Ada' },
  { value: 'alan', label: 'Alan' },
  { value: 'grace', label: 'Grace', disabled: true },
  { value: 'linus', label: 'Linus' },
];

describe('Dropdown', () => {
  const setup = (onEdit = vi.fn()) => {
    render(
      <Dropdown trigger={<Button>Actions</Button>}>
        <MenuItem onClick={onEdit}>Edit</MenuItem>
        <MenuItem disabled>Archive</MenuItem>
        <MenuItem>Delete</MenuItem>
      </Dropdown>,
    );
    return { user: userEvent.setup(), trigger: screen.getByRole('button'), onEdit };
  };

  it('opens from the keyboard, skips disabled items and returns focus on Escape', async () => {
    const { user, trigger } = setup();
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('runs the item once and closes', async () => {
    const { user, trigger, onEdit } = setup();
    await user.click(trigger);
    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('jumps to an item by typing', async () => {
    const { user, trigger } = setup();
    await user.click(trigger);
    await user.keyboard('d');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });
});

describe('MultiSelect', () => {
  it('selects with the keyboard, skipping disabled options, and submits with a form', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <MultiSelect label="People" name="people" options={people} onChange={onChange} />,
    );
    await user.tab();
    await user.keyboard('{Enter}');
    const listbox = screen.getByRole('listbox', { name: 'People' });
    expect(listbox).toHaveFocus();
    await user.keyboard(' {ArrowDown}{ArrowDown} ');
    expect(onChange).toHaveBeenLastCalledWith(['ada', 'linus']);
    const submitted = Array.from(
      container.querySelectorAll<HTMLInputElement>('input[name=people]'),
    );
    expect(submitted.map((input) => input.value)).toEqual(['ada', 'linus']);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveFocus();
  });
});

describe('Autocomplete', () => {
  it('filters, wraps and selects with the keyboard', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Autocomplete label="Person" options={people} onSelect={onSelect} />);
    const input = screen.getByRole('combobox', { name: 'Person' });
    await user.type(input, 'a');
    expect(screen.getAllByRole('option')).toHaveLength(3);
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith('alan');
    expect(input).toHaveValue('Alan');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('says so when nothing matches', async () => {
    const user = userEvent.setup();
    render(<Autocomplete label="Person" options={people} emptyMessage="Nobody" />);
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.getByText('Nobody')).toBeInTheDocument();
  });
});

describe('Tooltip', () => {
  it('describes the trigger while shown and closes on Escape', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Save changes" delayMs={0}>
        <button type="button">Save</button>
      </Tooltip>,
    );
    await user.tab();
    await waitFor(() => expect(screen.getByRole('tooltip')).toBeInTheDocument());
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Save changes');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});

describe('Popover', () => {
  it('moves focus in, names itself and closes from inside', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<Button>Filter</Button>} title="Filters">
        {({ close }) => <Button onClick={close}>Apply</Button>}
      </Popover>,
    );
    await user.click(screen.getByRole('button', { name: 'Filter' }));
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Filter' })).toHaveFocus();
  });
});

describe('layered overlays', () => {
  it('closes only the topmost layer on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Settings">
        <Dropdown trigger={<Button>More</Button>}>
          <MenuItem>Reset</MenuItem>
        </Dropdown>
      </Modal>,
    );
    await user.click(screen.getByRole('button', { name: 'More' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps Tab inside a modal', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Outside</button>
        <Modal open onClose={() => {}} title="Trap" footer={<Button>Done</Button>} />
      </>,
    );
    for (let i = 0; i < 4; i += 1) {
      await user.tab();
      expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement);
    }
  });
});

describe('DatePicker', () => {
  it('picks a day, submits it in local time and can be cleared', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <DatePicker
        label="Due"
        name="due"
        clearable
        defaultValue={new Date(2026, 6, 15)}
        onChange={onChange}
      />,
    );
    const hidden = () => container.querySelector<HTMLInputElement>('input[name=due]')!.value;
    expect(hidden()).toBe('2026-07-15');
    await user.click(screen.getByRole('button', { name: /Due/ }));
    expect(screen.getByRole('gridcell', { selected: true })).toHaveFocus();
    await user.keyboard('{ArrowRight}{Enter}');
    expect(hidden()).toBe('2026-07-16');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear date' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});

describe('CommandPalette', () => {
  it('opens on the shortcut, finds by keyword and runs the command', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <CommandPalette
        items={[
          { id: 'home', label: 'Go home', onSelect: vi.fn() },
          { id: 'theme', label: 'Toggle theme', keywords: ['dark'], onSelect },
        ]}
      />,
    );
    await user.keyboard('{Control>}k{/Control}');
    expect(screen.getByRole('combobox')).toHaveFocus();
    await user.keyboard('dark');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
