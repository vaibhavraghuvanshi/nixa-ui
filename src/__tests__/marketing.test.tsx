import { act, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  AuroraBackground,
  BeamsBackground,
  FlipWords,
  GradientBorder,
  HoverCardGrid,
  HoverCardItem,
  Meteors,
  Sparkles,
  TextReveal,
  TiltCard,
  Typewriter,
  WavesBackground,
} from '..';
import { graphemes } from '../internal/graphemes';
import * as server from '../server';

// jsdom has no IntersectionObserver, and then everything counts as on screen
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
/** What is on screen: the typed part, without the text that only holds the space. */
const typed = (root: HTMLElement) =>
  root.querySelector('[aria-hidden="true"]')?.firstChild?.textContent ?? '';
/** Each step is a new timer, set once React has rendered the one before. */
const tick = (times: number, ms: number) => {
  for (let i = 0; i < times; i++) wait(ms);
};

const reduceMotion = () =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Typewriter', () => {
  it('types one character at a time and says when it is done', () => {
    const onComplete = vi.fn();
    const { container } = render(<Typewriter text="Rye" speed={10} onComplete={onComplete} />);
    tick(2, 10);
    expect(typed(container)).toBe('Ry');
    expect(onComplete).not.toHaveBeenCalled();
    tick(5, 10);
    expect(typed(container)).toBe('Rye');
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('deletes a text before typing the next, and stays on the last', () => {
    const { container } = render(
      <Typewriter text={['ab', 'cd']} speed={10} deleteSpeed={10} hold={10} />,
    );
    tick(40, 10);
    expect(typed(container)).toBe('cd');
  });

  it('starts over with loop, until it is paused', () => {
    const { container } = render(
      <Typewriter loop text={['ab', 'cd']} speed={10} deleteSpeed={10} hold={10} />,
    );
    const seen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      wait(10);
      seen.add(typed(container));
    }
    expect([...seen].sort()).toEqual(['', 'a', 'ab', 'c', 'cd']);

    fireEvent.click(screen.getByRole('button', { name: 'Pause animation' }));
    const before = typed(container);
    tick(20, 10);
    expect(typed(container)).toBe(before);
    expect(screen.getByRole('button', { name: 'Play animation' })).toBeInTheDocument();
  });

  it('has no pause button for a short text', () => {
    render(<Typewriter text="Rye" />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('copes with a text that changes, or none at all', () => {
    const { container, rerender } = render(<Typewriter text="Sourdough" speed={10} />);
    tick(12, 10);
    rerender(<Typewriter text="Rye" speed={10} />);
    expect(typed(container)).toBe('Rye');
    rerender(<Typewriter text={[]} speed={10} />);
    tick(3, 10);
    expect(typed(container)).toBe('');
  });

  it('does not type with reduced motion', () => {
    reduceMotion();
    const { container } = render(<Typewriter loop text={['ab', 'cd']} speed={10} />);
    tick(30, 10);
    expect(typed(container)).toBe('');
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('FlipWords', () => {
  const shown = (root: HTMLElement) =>
    root.querySelector('[data-state="first"], [data-state="in"]')?.textContent;

  it('goes through the words and back to the first', () => {
    const { container } = render(<FlipWords words={['rye', 'oat']} interval={100} />);
    expect(shown(container)).toBe('rye');
    wait(100);
    expect(shown(container)).toBe('oat');
    wait(100);
    expect(shown(container)).toBe('rye');
  });

  it('stops while paused from outside', () => {
    const onPausedChange = vi.fn();
    const { container } = render(
      <FlipWords words={['rye', 'oat']} interval={100} paused onPausedChange={onPausedChange} />,
    );
    wait(500);
    expect(shown(container)).toBe('rye');
    fireEvent.click(screen.getByRole('button', { name: 'Play animation' }));
    expect(onPausedChange).toHaveBeenCalledWith(false);
  });

  it('keeps the first word with reduced motion, and a single word still', () => {
    const single = render(<FlipWords words={['rye']} interval={100} />);
    expect(single.queryByRole('button')).toBeNull();
    single.unmount();
    reduceMotion();
    const { container } = render(<FlipWords words={['rye', 'oat']} interval={100} />);
    wait(500);
    expect(shown(container)).toBe('rye');
  });
});

describe('TextReveal', () => {
  it('reads as one text, by word and by character', () => {
    const { container, rerender } = render(<TextReveal text="Fresh bread  daily" />);
    expect(container.textContent).toBe('Fresh bread  daily');
    rerender(<TextReveal by="character" text="Fresh bread" />);
    const hidden = container.querySelector('[aria-hidden="true"]');
    hidden?.remove();
    expect(container.textContent).toBe('Fresh bread');
  });

  it('is already shown in server HTML when it starts on load', () => {
    expect(renderToString(<TextReveal trigger="load" text="Hi" />)).toContain('data-shown');
    expect(renderToString(<TextReveal text="Hi" />)).not.toContain('data-shown');
  });
});

describe('cards', () => {
  it('TiltCard follows the mouse, not a finger, and runs your handler', () => {
    const onPointerMove = vi.fn();
    render(
      <TiltCard data-testid="card" onPointerMove={onPointerMove}>
        x
      </TiltCard>,
    );
    const card = screen.getByTestId('card');
    card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
    const move = (pointerType: string) => {
      const event = new MouseEvent('pointermove', { bubbles: true, clientX: 75, clientY: 20 });
      Object.defineProperty(event, 'pointerType', { value: pointerType });
      fireEvent(card, event);
      wait(50);
    };
    move('touch');
    expect(card.dataset.pointer).toBeUndefined();
    move('mouse');
    expect(card.style.getPropertyValue('--nixa-pointer-x')).toBe('0.750');
    expect(card.style.getPropertyValue('--nixa-pointer-y')).toBe('0.200');
    expect(onPointerMove).toHaveBeenCalledTimes(2);
  });

  it('HoverCardGrid keeps its own styles next to yours', () => {
    render(
      <HoverCardGrid data-testid="grid" style={{ color: 'red' }} gap={6}>
        <HoverCardItem title="Rye" headingLevel="h2" />
      </HoverCardGrid>,
    );
    const grid = screen.getByTestId('grid');
    expect(grid.style.color).toBe('red');
    expect(grid.style.getPropertyValue('--nixa-hover-grid-gap')).toBe('var(--nixa-space-6)');
    expect(screen.getByRole('heading', { level: 2, name: 'Rye' })).toBeInTheDocument();
  });
});

describe('moving backgrounds', () => {
  it.each([
    ['Sparkles', Sparkles],
    ['Meteors', Meteors],
    ['AuroraBackground', AuroraBackground],
    ['BeamsBackground', BeamsBackground],
    ['WavesBackground', WavesBackground],
  ])('%s runs until paused, and hides only the decoration', (_, Background) => {
    const onPausedChange = vi.fn();
    render(
      <Background data-testid="root" onPausedChange={onPausedChange}>
        <h1>Bread</h1>
      </Background>,
    );
    const root = screen.getByTestId('root');
    expect(root).toHaveAttribute('data-running');
    expect(screen.getByRole('heading', { name: 'Bread' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pause animation' }));
    expect(root).not.toHaveAttribute('data-running');
    expect(onPausedChange).toHaveBeenCalledWith(true);
  });

  it('scatters the same way on the server every time, and differently per seed', () => {
    const html = (seed: number) =>
      renderToString(
        <>
          <Sparkles seed={seed} />
          <Meteors seed={seed} />
        </>,
      );
    expect(html(1)).toBe(html(1));
    expect(html(1)).not.toBe(html(2));
    expect(html(1)).not.toContain('NaN');
  });

  it('copes with none at all', () => {
    expect(() => render(<Meteors count={0} />)).not.toThrow();
  });
});

describe('GradientBorder', () => {
  it('has a pause button only when it never stops by itself', () => {
    const { rerender } = render(<GradientBorder>x</GradientBorder>);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<GradientBorder animate="always">x</GradientBorder>);
    expect(screen.getByRole('button', { name: 'Pause animation' })).toBeInTheDocument();
    rerender(
      <GradientBorder animate="always" pauseButton={false}>
        x
      </GradientBorder>,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('helpers', () => {
  it('keeps emoji and accents whole', () => {
    expect(graphemes('a👩‍🍳é')).toEqual(['a', '👩‍🍳', 'é']);
  });

  it('the server entry has what a layout needs', () => {
    expect(server.getThemeScript({ storageKey: 'x' })).toContain('"x"');
    expect(server.cn('a', false, 'b')).toBe('a b');
    expect(server.spaceVar(4)).toBe('var(--nixa-space-4)');
  });
});
