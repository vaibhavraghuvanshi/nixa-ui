import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CodeBlock,
  CopyButton,
  FormField,
  Rating,
  SegmentedControl,
  Slider,
  Stepper,
  ThemeProvider,
  ThemeSwitcher,
  ToastProvider,
  useTheme,
  useToast,
  type ToastContextValue,
} from '../index';
import { highlight } from '../components/CodeBlock/highlight';

describe('Toast', () => {
  let api: ToastContextValue;
  const Grab = () => {
    api = useToast();
    return null;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    render(
      <ToastProvider max={2}>
        <Grab />
      </ToastProvider>,
    );
  });
  afterEach(() => vi.useRealTimers());

  const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

  it('waits while hovered', () => {
    act(() => void api.toast({ title: 'Saved' }));
    const item = screen.getByText('Saved').closest('[data-state]')!;
    wait(3000);
    fireEvent.mouseEnter(item);
    wait(10_000);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    fireEvent.mouseLeave(item);
    wait(1100);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('runs its action and closes', () => {
    const undo = vi.fn();
    act(() => void api.toast({ title: 'Deleted', action: { label: 'Undo', onClick: undo } }));
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(undo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Deleted')).not.toBeInTheDocument();
  });

  it('drops the oldest past the maximum', () => {
    act(() => ['One', 'Two', 'Three'].forEach((title) => api.toast({ title })));
    expect(screen.queryByText('One')).not.toBeInTheDocument();
    expect(screen.getByText('Three')).toBeInTheDocument();
  });

  it('follows a promise', async () => {
    const work = Promise.reject(new Error('offline'));
    await act(async () => {
      await api
        .promise(work, {
          loading: 'Saving',
          success: 'Saved',
          error: (reason) => `Failed: ${(reason as Error).message}`,
        })
        .catch(() => {});
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Failed: offline');
    wait(4000);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('inputs', () => {
  it('SegmentedControl works like radio buttons', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SegmentedControl
        aria-label="View"
        options={[
          { value: 'list', label: 'List' },
          { value: 'grid', label: 'Grid' },
        ]}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenCalledWith('grid');
  });

  it('Slider reports numbers and reads out the formatted value', () => {
    const onChange = vi.fn();
    render(<Slider label="Volume" showValue formatValue={(v) => `${v}%`} onChange={onChange} />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    fireEvent.change(slider, { target: { value: '40' } });
    expect(onChange).toHaveBeenCalledWith(40);
    expect(slider).toHaveAttribute('aria-valuetext', '40%');
  });

  it('Rating picks a star, or shows a fraction read-only', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(<Rating onChange={onChange} />);
    await user.click(screen.getByRole('radio', { name: '4 stars' }));
    expect(onChange).toHaveBeenCalledWith(4);
    rerender(<Rating readOnly value={4.3} />);
    expect(screen.getByRole('img', { name: 'Rating: 4.3 out of 5' })).toBeInTheDocument();
  });

  it('FormField wires a foreign control to its label and error', () => {
    render(
      <FormField label="Color" error="Pick one" required>
        <input type="color" />
      </FormField>,
    );
    const input = screen.getByLabelText(/Color/);
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('Pick one');
  });

  it('Stepper marks the current step', () => {
    render(<Stepper activeStep={1} steps={[{ title: 'Cart' }, { title: 'Pay' }]} />);
    const [cart, pay] = screen.getAllByRole('listitem');
    expect(cart).toHaveTextContent('Completed');
    expect(pay).toHaveAttribute('aria-current', 'step');
  });
});

describe('CopyButton', () => {
  it('confirms only when the copy worked', async () => {
    const user = userEvent.setup();
    const onCopied = vi.fn();
    render(<CopyButton value="npm i" onCopied={onCopied} />);
    const write = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error());
    await user.click(screen.getByRole('button', { name: 'Copy' }));
    expect(onCopied).not.toHaveBeenCalled();
    write.mockRestore();
    await user.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument();
    expect(onCopied).toHaveBeenCalledWith('npm i');
  });
});

describe('CodeBlock', () => {
  const samples: Array<[string, string]> = [
    ['tsx', 'import { A } from \'a\'; // note\nconst x = <A url="https://a.b">`t ${1}`</A>;'],
    ['css', '/* c */ .a { --b: #fff; width: 10px }'],
    ['bash', 'npm install a # comment'],
    ['text', 'const x'],
  ];

  it.each(samples)('highlights %s without changing the text', (language, code) => {
    expect(
      highlight(code, language)
        .map((token) => token.text)
        .join(''),
    ).toBe(code);
  });

  it('recognises the basics', () => {
    const tokens = highlight(samples[0][1], 'tsx');
    const kinds = (kind: string) => tokens.filter((t) => t.kind === kind).map((t) => t.text);
    expect(kinds('keyword')).toEqual(['import', 'from', 'const']);
    expect(kinds('comment')).toEqual(['// note']);
    expect(kinds('string')).toContain('"https://a.b"');
    expect(kinds('tag')).toContain('<A');
  });

  it('renders the code', () => {
    render(<CodeBlock code="const a = 1;" title="a.ts" />);
    expect(screen.getByText('a.ts')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
  });
});

describe('ThemeProvider', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('shares one theme between the switcher and useTheme, and remembers it', async () => {
    const user = userEvent.setup();
    const Show = () => <p>theme: {useTheme().theme}</p>;
    const app = (
      <ThemeProvider>
        <ThemeSwitcher />
        <Show />
      </ThemeProvider>
    );
    const { unmount } = render(app);
    expect(screen.getByText('theme: light')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(screen.getByText('theme: dark')).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    unmount();
    render(app);
    expect(screen.getByText('theme: dark')).toBeInTheDocument();
  });
});
