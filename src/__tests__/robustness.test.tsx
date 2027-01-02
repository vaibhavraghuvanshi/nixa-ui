/* eslint-disable @eslint-react/dom-no-script-url -- these are the attacks under test */
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Autocomplete,
  Avatar,
  Breadcrumb,
  Calendar,
  CommandPalette,
  DataTable,
  DatePicker,
  DateRangePicker,
  ErrorBoundary,
  FileUpload,
  InfiniteScroll,
  Link,
  LinkButton,
  List,
  ListItem,
  MenuItem,
  Modal,
  MultiSelect,
  NumberInput,
  OTPInput,
  Pagination,
  SidebarItem,
  TreeView,
} from '..';
import { mergeRefs } from '../utils/compose';
import { highlight } from '../components/CodeBlock/highlight';

// Data an API can send but the types don't allow
const missing = undefined as never;
const nothing = null as never;

afterEach(() => vi.unstubAllGlobals());

describe('bad data does not crash the app', () => {
  it.each([
    ['DataTable', () => <DataTable columns={[{ key: 'a', header: 'A' }]} data={missing} />],
    ['DataTable null', () => <DataTable columns={[{ key: 'a', header: 'A' }]} data={nothing} />],
    ['MultiSelect', () => <MultiSelect label="x" options={missing} value={nothing} />],
    ['Autocomplete', () => <Autocomplete label="x" options={missing} />],
    ['CommandPalette', () => <CommandPalette open items={missing} />],
    ['TreeView', () => <TreeView nodes={missing} />],
    ['invalid Calendar date', () => <Calendar value={new Date('nope')} />],
    ['string Calendar date', () => <Calendar value={'2026-01-02' as never} />],
    ['invalid DatePicker date', () => <DatePicker label="x" value={new Date('nope')} />],
    [
      'half a date range',
      () => <DateRangePicker label="x" value={{ start: new Date() } as never} />,
    ],
    ['underscore locale', () => <DatePicker label="x" locale="en_US" value={new Date()} />],
    ['nonsense locale', () => <Calendar locale="not a locale" />],
  ])('%s', (_, ui) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(ui())).not.toThrow();
  });

  it('ErrorBoundary catches thrown values that are not errors', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    for (const value of [null, undefined, 'text', 0]) {
      const Broken = () => {
        throw value;
      };
      const { unmount } = render(
        <ErrorBoundary fallback={(error) => <p>caught {String(error instanceof Error)}</p>}>
          <Broken />
        </ErrorBoundary>,
      );
      expect(screen.getByText('caught true')).toBeInTheDocument();
      unmount();
    }
  });

  it('rounds up a fractional page count', () => {
    render(<Pagination page={1} pageCount={2.5} onPageChange={() => {}} />);
    expect(screen.getByRole('button', { name: 'Go to page 3' })).toBeInTheDocument();
  });

  it('keeps emoji whole in initials', () => {
    const { container } = render(<Avatar name="😀 Smith" />);
    expect(container.textContent).toBe('😀S');
  });

  it('steps by very small amounts', async () => {
    render(<NumberInput label="n" step={1e-7} defaultValue={0} showStepper />);
    await userEvent.click(screen.getByRole('button', { name: 'Increase value', hidden: true }));
    expect(screen.getByRole('spinbutton')).toHaveValue(1e-7);
  });

  it('keeps a code digit when an invalid character is typed over it', () => {
    const onChange = vi.fn();
    render(<OTPInput defaultValue="12" onChange={onChange} />);
    fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: 'x' } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('runs React 19 ref cleanups instead of calling the ref with null', () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const merged = mergeRefs<HTMLElement>(ref);
    merged(document.body);
    merged(null);
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledTimes(1);
  });

  it('does not fight another focus trap forever', () => {
    const outside = document.createElement('button');
    document.body.append(outside);
    let calls = 0;
    const theirTrap = (event: FocusEvent) => {
      if (event.target !== outside && ++calls < 50) outside.focus();
    };
    render(
      <Modal open onClose={() => {}} title="t">
        x
      </Modal>,
    );
    document.addEventListener('focusin', theirTrap);
    act(() => outside.focus());
    document.removeEventListener('focusin', theirTrap);
    outside.remove();
    expect(calls).toBeLessThan(5);
  });
});

describe('InfiniteScroll requests', () => {
  const stubObserver = () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(private callback: (entries: object[]) => void) {}
        observe() {
          this.callback([{ isIntersecting: true }]);
        }
        disconnect() {}
      },
    );
  };

  it('works without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<InfiniteScroll hasMore onLoadMore={() => {}} />);
    expect(screen.getByRole('button', { name: 'Load more' })).toBeInTheDocument();
  });

  it('asks for a page once, even if clicked before loading starts', () => {
    stubObserver();
    const onLoadMore = vi.fn(() => new Promise(() => {}));
    render(<InfiniteScroll hasMore onLoadMore={onLoadMore} />);
    fireEvent.click(screen.getByRole('button', { name: 'Load more' }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('stops retrying by itself after an error', () => {
    stubObserver();
    const onLoadMore = vi.fn();
    const ui = (props: object) => <InfiniteScroll hasMore onLoadMore={onLoadMore} {...props} />;
    const { rerender } = render(ui({}));
    rerender(ui({ loading: true }));
    rerender(ui({ error: 'Could not load' }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onLoadMore).toHaveBeenCalledTimes(2);
  });
});

describe('security', () => {
  const bad = ' java\nscript:alert(1)';

  it('drops script URLs from every link', () => {
    const { container } = render(
      <>
        <Link href={bad}>a</Link>
        <LinkButton href="JAVASCRIPT:alert(1)">b</LinkButton>
        <List>
          <ListItem title="c" href={bad} />
        </List>
        <ul role="menu">
          <MenuItem href="vbscript:x">d</MenuItem>
        </ul>
        <SidebarItem href={bad}>e</SidebarItem>
        <Breadcrumb items={[{ label: 'f', href: bad }, { label: 'g' }]} />
      </>,
    );
    expect(container.innerHTML).not.toMatch(/script:/i);
  });

  it('keeps ordinary URLs', () => {
    for (const href of [
      '/a',
      '#b',
      '?c=javascript:1',
      'https://x.test',
      'mailto:a@b.test',
      'd:e',
    ]) {
      const { unmount } = render(<Link href={href}>x</Link>);
      expect(screen.getByText('x')).toHaveAttribute('href', href);
      unmount();
    }
  });

  it('protects every new tab and keeps the given rel', () => {
    render(
      <>
        <Link href="/a" target="_blank">
          a
        </Link>
        <LinkButton href="/b" external rel="nofollow">
          b
        </LinkButton>
      </>,
    );
    expect(screen.getByText('a')).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('b')).toHaveAttribute('rel', 'nofollow noopener noreferrer');
  });

  it('does not show internal error text to visitors', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => {
      throw new Error('connect db-internal:5432');
    };
    const { unmount } = render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>,
    );
    expect(document.body).not.toHaveTextContent('db-internal');
    unmount();
    render(
      <ErrorBoundary showDetails>
        <Broken />
      </ErrorBoundary>,
    );
    expect(document.body).toHaveTextContent('db-internal');
  });

  it('does not leave a rejected file in the form field', async () => {
    const onReject = vi.fn();
    const { container } = render(<FileUpload name="f" maxSize={1} onReject={onReject} />);
    const input = container.querySelector('input')!;
    await userEvent.upload(input, new File(['too big'], 'a.txt'));
    expect(onReject).toHaveBeenCalled();
    expect(input.files).toHaveLength(0);
  });

  it('shows the real order of a disguised file name', async () => {
    const { container } = render(<FileUpload name="f" />);
    await userEvent.upload(
      container.querySelector('input')!,
      new File(['x'], 'photo\u202Egnp.exe'),
    );
    expect(screen.getByText('photognp.exe')).toBeInTheDocument();
  });

  it.each(['/*', '<!--', '"\\', '`\\', ' '])('highlights hostile code quickly: %s', (part) => {
    const code = part.repeat(100_000 / part.length);
    const start = performance.now();
    for (const language of ['tsx', 'css', 'bash']) highlight(code, language);
    expect(performance.now() - start).toBeLessThan(1500);
    expect(
      highlight(code, 'tsx')
        .map((token) => token.text)
        .join(''),
    ).toBe(code);
  });

  it('uses no regex syntax that older Safari rejects', async () => {
    const { readFileSync, globSync } = await import('node:fs');
    const sources = globSync('src/{components,hooks,internal,utils}/**/*.{ts,tsx}');
    expect(sources.length).toBeGreaterThan(100);
    for (const file of sources) expect(readFileSync(file, 'utf8')).not.toMatch(/\(\?<[!=]/);
  });
});
