import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor, within } from 'storybook/test';
import { Default as AutocompleteDefault } from '../../components/Autocomplete/Autocomplete.stories';
import { Default as CommandPaletteDefault } from '../../components/CommandPalette/CommandPalette.stories';
import { Clearable as DatePickerClearable } from '../../components/DatePicker/DatePicker.stories';
import { Default as DropdownDefault } from '../../components/Dropdown/Dropdown.stories';
import { Default as KanbanDefault } from '../../components/KanbanBoard/KanbanBoard.stories';
import { Default as ModalDefault } from '../../components/Modal/Modal.stories';
import { Selectable as TableSelectable } from '../../components/Table/Table.stories';
import { Default as TabsDefault } from '../../components/Tabs/Tabs.stories';
import { WithAction as ToastWithAction } from '../../components/Toast/Toast.stories';
import { Default as TooltipDefault } from '../../components/Tooltip/Tooltip.stories';
import { Autocomplete, DatePicker } from '../../index';

/**
 * What needs a real browser: focus, the top layer, scrolling and pointer events.
 * The stories themselves come from the component folders. Kept apart from those
 * files because the website bundles them, and it has no use for the test tools.
 */
const meta: Meta = {
  title: 'Tests/Interactions',
  // No docs page, and one theme is enough for behaviour
  tags: ['!autodocs', 'behaviour'],
};

export default meta;
type Story = StoryObj;

/** The story's own render function, whatever props it is typed for. */
const renderOf = (story: { render?: unknown }) => story.render as NonNullable<Story['render']>;

export const ModalKeepsFocus: Story = {
  render: renderOf(ModalDefault),
  play: async ({ canvas }) => {
    const opener = canvas.getByRole('button', { name: 'Open modal' });
    await userEvent.click(opener);
    const dialog = await screen.findByRole('dialog', { name: 'Example modal' });
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));

    for (let press = 0; press < 5; press++) {
      await userEvent.tab();
      await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(opener).toHaveFocus();
  },
};

export const DropdownByKeyboard: Story = {
  render: renderOf(DropdownDefault),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Actions' });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const menu = await screen.findByRole('menu');
    const item = (name: RegExp) => within(menu).getByRole('menuitem', { name });
    await waitFor(() => expect(item(/Duplicate/)).toHaveFocus());

    await userEvent.keyboard('{End}');
    await expect(item(/Delete/)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(item(/Duplicate/)).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

export const TabsByKeyboard: Story = {
  render: renderOf(TabsDefault),
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole('tab');
    await userEvent.click(first);
    await userEvent.keyboard('{ArrowRight}');
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel')).toHaveAccessibleName(second.textContent ?? '');
  },
};

export const AutocompleteByKeyboard: Story = {
  render: () => <Autocomplete {...AutocompleteDefault.args!} options={['Apple', 'Banana']} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('combobox', { name: 'Fruit' });
    await userEvent.type(input, 'ban');
    await screen.findByRole('option', { name: 'Banana' });
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(input).toHaveValue('Banana');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  },
};

export const CommandPaletteSearch: Story = {
  render: renderOf(CommandPaletteDefault),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Search' }));
    const dialog = await screen.findByRole('dialog');
    const input = within(dialog).getByRole('combobox');
    await waitFor(() => expect(input).toHaveFocus());
    // Found through its keywords, not its label
    await userEvent.type(input, 'night');
    await expect(within(dialog).getAllByRole('option')).toHaveLength(1);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  },
};

export const DatePickerByKeyboard: Story = {
  render: () => (
    <DatePicker
      {...DatePickerClearable.args}
      label="Due date"
      defaultValue={new Date(2025, 0, 31)}
    />
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: /Due date/ });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Choose a date' });
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    // The day after 31 January is in the next month
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent(/Feb/);
    await expect(trigger).toHaveFocus();
  },
};

export const KanbanMoveByKeyboard: Story = {
  render: renderOf(KanbanDefault),
  play: async ({ canvas }) => {
    const card = canvas.getByText('Write docs').closest('article')!;
    card.focus();
    await userEvent.keyboard(' {ArrowRight} ');
    await expect(canvas.getByText('Write docs dropped in In progress.')).toBeInTheDocument();
  },
};

export const TableSelection: Story = {
  render: renderOf(TableSelectable),
  play: async ({ canvas }) => {
    const [all, ...rows] = canvas.getAllByRole('checkbox');
    await expect((all as HTMLInputElement).indeterminate).toBe(true);
    await userEvent.click(all);
    for (const row of rows) await expect(row).toBeChecked();
    await userEvent.click(all);
    for (const row of rows) await expect(row).not.toBeChecked();
  },
};

export const ToastUndo: Story = {
  render: renderOf(ToastWithAction),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Archive project' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Undo' }));
    // It fades in, so it is on the page before it can be seen
    const restored = await screen.findByText('Project restored');
    await waitFor(() => expect(restored).toBeVisible());
  },
};

export const TooltipOnFocus: Story = {
  render: renderOf(TooltipDefault),
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    const tooltip = await screen.findByRole('tooltip');
    await expect(canvas.getByRole('button')).toHaveAccessibleDescription(tooltip.textContent ?? '');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument());
  },
};
