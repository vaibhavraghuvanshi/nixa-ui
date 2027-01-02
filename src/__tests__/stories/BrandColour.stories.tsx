import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { expect, within } from 'storybook/test';
import { Badge, Button, Chip, Input, Link, Stack, Tag } from '../../index';

/** One variable rebrands everything. Runs in both themes, so axe checks the contrast too. */
const meta: Meta = {
  title: 'Tests/Brand colour',
  tags: ['!autodocs'],
};

export default meta;
type Story = StoryObj;

const teal = '#0f766e';
const rose = '#be123c';

const isDark = () => document.documentElement.dataset.theme === 'dark';
/** The colour, written the way `getComputedStyle` writes it. */
function computed(colour: string) {
  const probe = document.body.appendChild(document.createElement('i'));
  probe.style.color = colour;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}
const mix = (colour: string, amount: number, other: string) =>
  computed(`color-mix(in srgb, ${colour} ${amount}%, ${other})`);
const softFill = (colour: string, dark: boolean) =>
  dark ? mix(colour, 16, 'transparent') : mix(colour, 9, 'white');
const lightBrands = ['#facc15', '#a3e635', '#2dd4bf', '#fda4af', '#f97316', '#f4f4f5', '#777777'];
const darkBrands = ['#4f46e5', '#0f766e', '#be123c', '#18181b', '#757575'];

/** What these colours look like painted over each other, as red, green and blue. */
function pixel(...colours: string[]) {
  const context = document.createElement('canvas').getContext('2d')!;
  for (const colour of colours) {
    context.fillStyle = colour;
    context.fillRect(0, 0, 1, 1);
  }
  return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
}

/** WCAG relative luminance. */
function luminance(...colours: string[]) {
  const [r, g, b] = pixel(...colours).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number, b: number) {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** The text reads on its own fill, over the page. */
async function expectReadable(element: HTMLElement, fill?: string) {
  const style = getComputedStyle(element);
  const page = style.getPropertyValue('--nixa-color-surface');
  if (fill) await expect(style.backgroundColor).toBe(fill);
  await expect(
    contrast(luminance(style.color), luminance(page, style.backgroundColor)),
  ).toBeGreaterThanOrEqual(4.5);
}

function Examples() {
  return (
    <Stack gap={4}>
      <Stack direction="row" gap={3} align="center" wrap>
        <Button variant="primary">Save</Button>
        <Button variant="soft">Preview</Button>
        <Button variant="link">Cancel</Button>
        <Link href="#terms">Terms</Link>
      </Stack>
      <Stack direction="row" gap={3} align="center" wrap>
        <Badge variant="primary">New</Badge>
        <Chip variant="primary">Open</Chip>
        <Tag variant="primary">Beta</Tag>
      </Stack>
      <Input label="Email" />
    </Stack>
  );
}

/** The recipe in the docs: the primary colour on the whole page. */
export const WholePage: Story = {
  render: () => (
    <>
      <style>{`:root { --nixa-color-primary: ${teal}; }`}</style>
      <Examples />
    </>
  ),
  play: async ({ canvas }) => {
    const dark = isDark();
    const soft = canvas.getByRole('button', { name: 'Preview' });
    await expectReadable(soft, softFill(teal, dark));
    for (const link of [
      canvas.getByRole('link', { name: 'Terms' }),
      canvas.getByRole('button', { name: 'Cancel' }),
    ]) {
      await expectReadable(link);
    }
  },
};

/** `data-theme` next to the colour mixes the shades again for that part only. */
export const PartOfAPage: Story = {
  render: () => (
    <Stack gap={4}>
      {(['light', 'dark'] as const).map((theme) => (
        <section
          key={theme}
          aria-label={theme}
          data-theme={theme}
          style={
            {
              '--nixa-color-primary': rose,
              padding: 24,
              color: 'var(--nixa-color-text)',
              background: 'var(--nixa-color-surface)',
            } as CSSProperties
          }
        >
          <Examples />
        </section>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const theme of ['light', 'dark']) {
      const part = within(canvas.getByRole('region', { name: theme }));
      const dark = theme === 'dark';
      await expectReadable(part.getByRole('button', { name: 'Preview' }), softFill(rose, dark));
      const link = part.getByRole('link', { name: 'Terms' });
      await expectReadable(link);
      // Dark enough for a white page already, so it stays exactly the brand's colour
      if (!dark) await expect(pixel(getComputedStyle(link).color)).toEqual(pixel(rose));
    }
  },
};

/** Text on the primary colour turns black or white, and hover moves away from it. */
export const TextFollowsColour: Story = {
  render: () => (
    <Stack gap={4}>
      {(['light', 'dark'] as const).map((theme) => (
        <Stack key={theme} direction="row" gap={3} wrap>
          {[...lightBrands, ...darkBrands].map((colour) => (
            <div
              key={colour}
              data-theme={theme}
              data-testid={`${theme} ${colour}`}
              style={{ '--nixa-color-primary': colour } as CSSProperties}
            >
              <Button variant="primary">{colour}</Button>
              {['hover', 'active'].map((state) => (
                <span
                  key={state}
                  style={{
                    padding: 8,
                    color: 'var(--nixa-color-primary-fg)',
                    background: `var(--nixa-color-primary-${state})`,
                  }}
                >
                  {state}
                </span>
              ))}
            </div>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const theme of ['light', 'dark']) {
      for (const colour of [...lightBrands, ...darkBrands]) {
        const part = canvas.getByTestId(`${theme} ${colour}`);
        const text = lightBrands.includes(colour) ? 0 : 1;
        for (const element of [
          within(part).getByRole('button'),
          within(part).getByText('hover'),
          within(part).getByText('active'),
        ]) {
          const style = getComputedStyle(element);
          const fg = luminance(style.color);
          const fill = luminance(style.backgroundColor);
          await expect(fg).toBeCloseTo(text);
          await expect(contrast(fg, fill)).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  },
};

/** Pale and deep brands keep links, soft fills and the focus ring readable in both themes. */
export const AnyBrand: Story = {
  render: () => (
    <Stack gap={4}>
      {(['light', 'dark'] as const).map((theme) =>
        ['#fef08a', '#facc15', '#f4f4f5', '#09090b', '#1e1b4b'].map((colour) => (
          <section
            key={theme + colour}
            aria-label={`${theme} ${colour}`}
            data-theme={theme}
            style={
              {
                '--nixa-color-primary': colour,
                padding: 24,
                color: 'var(--nixa-color-text)',
                background: 'var(--nixa-color-surface)',
              } as CSSProperties
            }
          >
            <Examples />
            <i data-testid="ring" style={{ color: 'var(--nixa-color-ring)' }} aria-hidden />
          </section>
        )),
      )}
    </Stack>
  ),
  play: async ({ canvas }) => {
    for (const section of canvas.getAllByRole('region')) {
      const part = within(section);
      await expectReadable(part.getByRole('button', { name: 'Preview' }));
      await expectReadable(part.getByRole('button', { name: 'Cancel' }));
      await expectReadable(part.getByRole('link', { name: 'Terms' }));
      const page = getComputedStyle(section).backgroundColor;
      const ring = getComputedStyle(part.getByTestId('ring')).color;
      await expect(contrast(luminance(page, ring), luminance(page))).toBeGreaterThanOrEqual(3);
    }
  },
};

/** A text colour chosen by the app wins, and hover still moves away from it. */
export const OwnTextColour: Story = {
  render: () => (
    <>
      <style>{`:root { --nixa-color-primary: #2dd4bf; --nixa-color-primary-fg: #042f2e; }`}</style>
      <Button variant="primary">Save</Button>
      <i style={{ color: 'var(--nixa-color-primary-hover)' }} data-testid="hover" aria-hidden />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveStyle({ color: '#042f2e' });
    const hover = luminance(getComputedStyle(canvas.getByTestId('hover')).color);
    await expect(hover).toBeGreaterThan(luminance('#2dd4bf'));
  },
};

/** Apps that already choose their own shades keep them. */
export const OwnShades: Story = {
  render: () => (
    <>
      <style>{`:root {
        --nixa-color-primary: ${teal};
        --nixa-color-primary-soft: #18181b;
        --nixa-color-primary-soft-fg: #fafafa;
      }`}</style>
      <Button variant="soft">Preview</Button>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Preview' })).toHaveStyle({
      color: '#fafafa',
      backgroundColor: '#18181b',
    });
  },
};
