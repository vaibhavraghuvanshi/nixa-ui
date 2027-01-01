import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';
import {
  AuroraBackground,
  BentoGrid,
  BentoItem,
  Button,
  FlipWords,
  GradientBorder,
  Heading,
  HoverCardGrid,
  HoverCardItem,
  Link,
  Meteors,
  PinCard,
  Spotlight,
  TextReveal,
  TiltCard,
  Typewriter,
} from '../../index';

/** What needs a real browser: layout, hit testing, focus and being on screen. */
const meta: Meta = {
  title: 'Tests/Marketing',
  tags: ['!autodocs', 'behaviour'],
};

export default meta;
type Story = StoryObj;

const onLink = fn();
const onButton = fn();

/** The element a click in this spot would land on. */
function at(element: Element, x: number, y: number) {
  const box = element.getBoundingClientRect();
  return document.elementFromPoint(box.left + box.width * x, box.top + box.height * y);
}

/** The whole card is the link, except for other controls in it. */
export const LinkCoversTheCard: Story = {
  render: () => (
    <BentoGrid columns={2} style={{ width: '38rem' }}>
      <BentoItem data-testid="bento" title={<Link href="#orders">Orders</Link>} description="Today">
        <Button size="sm" onClick={onButton}>
          Pack
        </Button>
      </BentoItem>
      <PinCard data-testid="pin" label="Open" title={<Link href="#stock">Stock</Link>} />
    </BentoGrid>
  ),
  play: async ({ canvas }) => {
    const bento = canvas.getByTestId('bento');
    const link = canvas.getByRole('link', { name: 'Orders' });
    await expect(at(bento, 0.9, 0.1)).toBe(link);
    await expect(at(bento, 0.5, 0.5)).toBe(link);
    const button = canvas.getByRole('button', { name: 'Pack' });
    await expect(button.contains(at(button, 0.5, 0.5))).toBe(true);
  },
};

/** The highlight sits exactly behind the focused card and moves with Tab. */
export const HighlightFollowsFocus: Story = {
  render: () => (
    <div style={{ width: '40rem' }}>
      <HoverCardGrid data-testid="grid" minChildWidth="12rem">
        {['Rye', 'Oat', 'Spelt', 'Wheat'].map((name) => (
          <HoverCardItem key={name} data-testid={name} title={<Link href="#a">{name}</Link>} />
        ))}
      </HoverCardGrid>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const grid = canvas.getByTestId('grid');
    for (const name of ['Rye', 'Oat', 'Spelt', 'Wheat']) {
      await userEvent.tab();
      await expect(canvas.getByRole('link', { name })).toHaveFocus();
      const card = canvas.getByTestId(name);
      await waitFor(() => {
        const highlight = grid.querySelector('[data-active]')?.getBoundingClientRect();
        const box = card.getBoundingClientRect();
        expect(Math.abs((highlight?.left ?? -99) - box.left)).toBeLessThan(1);
        expect(Math.abs((highlight?.top ?? -99) - box.top)).toBeLessThan(1);
        expect(Math.abs((highlight?.width ?? 0) - box.width)).toBeLessThan(1);
      });
    }
  },
};

/** A narrow place gets one column and nothing sticks out. */
export const BentoInANarrowPlace: Story = {
  render: () => (
    <div style={{ width: '18rem' }} data-testid="place">
      <BentoGrid columns={4}>
        <BentoItem data-testid="wide" colSpan={4} title="Wide" />
        <BentoItem data-testid="second" colSpan={2} title="Second" />
      </BentoGrid>
    </div>
  ),
  play: async ({ canvas }) => {
    const place = canvas.getByTestId('place');
    await expect(place.scrollWidth).toBe(place.clientWidth);
    const wide = canvas.getByTestId('wide').getBoundingClientRect();
    const second = canvas.getByTestId('second').getBoundingClientRect();
    await expect(second.top).toBeGreaterThan(wide.bottom);
    await expect(second.width).toBe(wide.width);
  },
};

/** The page must not jump while text is typed or words change. */
export const TextHoldsItsPlace: Story = {
  render: () => (
    <div data-testid="text" style={{ width: '20rem' }}>
      <Heading as="h2">
        <Typewriter speed={8} text="A sentence long enough to need more than one line here" />
      </Heading>
      <Heading as="h2">
        For <FlipWords interval={80} words={['me', 'the whole office']} />
      </Heading>
    </div>
  ),
  play: async ({ canvas }) => {
    const text = canvas.getByTestId('text');
    const heights = new Set<number>();
    for (let i = 0; i < 15; i++) {
      heights.add(text.offsetHeight);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    await expect([...heights]).toHaveLength(1);
  },
};

/** Nothing plays below the fold, and the text appears once scrolled to. */
export const WaitsUntilOnScreen: Story = {
  render: () => (
    <div data-testid="scroller" tabIndex={0} style={{ height: '10rem', overflow: 'auto' }}>
      <div style={{ height: '40rem' }}>Scroll down</div>
      <TextReveal data-testid="reveal" text="Here now" />
    </div>
  ),
  play: async ({ canvas }) => {
    const reveal = canvas.getByTestId('reveal');
    await new Promise((resolve) => setTimeout(resolve, 200));
    await expect(reveal).not.toHaveAttribute('data-shown');
    const scroller = canvas.getByTestId('scroller');
    scroller.scrollTop = scroller.scrollHeight;
    await waitFor(() => expect(reveal).toHaveAttribute('data-shown'));
    await waitFor(() => expect(getComputedStyle(reveal.children[1]).opacity).toBe('1'));
  },
};

/** A button on a leaning card still works. */
export const TiltedButtonWorks: Story = {
  render: () => (
    <TiltCard data-testid="tilt" style={{ width: '18rem' }}>
      <Button onClick={onLink}>Order</Button>
    </TiltCard>
  ),
  play: async ({ canvas, userEvent }) => {
    onLink.mockClear();
    const button = canvas.getByRole('button', { name: 'Order' });
    await userEvent.hover(button);
    await userEvent.click(button);
    await expect(onLink).toHaveBeenCalledTimes(1);
  },
};

/** Decoration is behind the content and never takes a click. */
export const ContentStaysInFront: Story = {
  render: () => (
    <div style={{ width: '24rem' }}>
      {[AuroraBackground, Meteors, Spotlight].map((Background, index) => (
        <Background key={index} style={{ padding: '2rem' }}>
          <Button>{`Order ${index}`}</Button>
        </Background>
      ))}
      <GradientBorder glow>
        <Button>Order 3</Button>
      </GradientBorder>
    </div>
  ),
  play: async ({ canvas }) => {
    for (let index = 0; index < 4; index++) {
      const button = canvas.getByRole('button', { name: `Order ${index}` });
      await expect(button.contains(at(button, 0.5, 0.5))).toBe(true);
    }
  },
};

const isRunning = (root: Element) =>
  root.getAnimations({ subtree: true }).some(({ playState }) => playState === 'running');

/** Off screen or paused, nothing uses the processor. */
export const BackgroundsRest: Story = {
  render: () => (
    <div data-testid="scroller" tabIndex={0} style={{ height: '12rem', overflow: 'auto' }}>
      <AuroraBackground data-testid="aurora" style={{ height: '10rem' }}>
        Here
      </AuroraBackground>
      <div style={{ height: '40rem' }} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const aurora = canvas.getByTestId('aurora');
    await waitFor(() => expect(isRunning(aurora)).toBe(true));
    const scroller = canvas.getByTestId('scroller');
    scroller.scrollTop = scroller.scrollHeight;
    await waitFor(() => expect(isRunning(aurora)).toBe(false));
    scroller.scrollTop = 0;
    await waitFor(() => expect(isRunning(aurora)).toBe(true));
    await userEvent.click(canvas.getByRole('button', { name: 'Pause animation' }));
    await waitFor(() => expect(isRunning(aurora)).toBe(false));
  },
};

/** The border turns while something inside has focus. */
export const BorderTurnsOnFocus: Story = {
  render: () => (
    <GradientBorder data-testid="border" inline radius="md">
      <Button>Order</Button>
    </GradientBorder>
  ),
  play: async ({ canvas, userEvent }) => {
    const border = canvas.getByTestId('border');
    await expect(isRunning(border)).toBe(false);
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Order' })).toHaveFocus();
    await waitFor(() => expect(isRunning(border)).toBe(true));
  },
};
