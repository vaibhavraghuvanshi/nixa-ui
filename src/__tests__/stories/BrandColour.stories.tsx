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
const softText = (colour: string, dark: boolean) =>
  dark ? mix(colour, 55, 'white') : mix(colour, 86, 'black');
const linkText = (colour: string, dark: boolean) =>
  dark ? mix(colour, 70, 'white') : computed(colour);

async function expectColours(element: HTMLElement, text: string, fill?: string) {
  const style = getComputedStyle(element);
  await expect(style.color).toBe(text);
  if (fill) await expect(style.backgroundColor).toBe(fill);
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
    await expectColours(soft, softText(teal, dark), softFill(teal, dark));
    for (const link of [
      canvas.getByRole('link', { name: 'Terms' }),
      canvas.getByRole('button', { name: 'Cancel' }),
    ]) {
      await expectColours(link, linkText(teal, dark));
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
      await expectColours(
        part.getByRole('button', { name: 'Preview' }),
        softText(rose, dark),
        softFill(rose, dark),
      );
      await expectColours(part.getByRole('link', { name: 'Terms' }), linkText(rose, dark));
    }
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
