'use client';

import { useState, type CSSProperties } from 'react';
import { Button, Checkbox, Link, ProgressBar, SegmentedControl, Stack, Switch } from '../../index';

/** The primary colour in light, then in dark. */
const brands: Record<string, [string, string] | undefined> = {
  Indigo: undefined,
  Teal: ['#0f766e', '#2dd4bf'],
  Rose: ['#be123c', '#fda4af'],
};

/** Changes the primary colour, plus the text on it in dark, and nothing else. */
export function BrandDemo() {
  const [name, setName] = useState('Teal');
  const brand = brands[name];
  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Brand colour"
        options={Object.keys(brands).map((value) => ({ value, label: value }))}
        value={name}
        onChange={setName}
      />
      <BrandPanel
        theme="light"
        style={brand && ({ '--nixa-color-primary': brand[0] } as CSSProperties)}
      />
      <BrandPanel
        theme="dark"
        style={
          brand &&
          ({
            '--nixa-color-primary': brand[1],
            '--nixa-color-primary-fg': '#09090b',
          } as CSSProperties)
        }
      />
    </Stack>
  );
}

function BrandPanel({ theme, style }: { theme: 'light' | 'dark'; style?: CSSProperties }) {
  return (
    <div
      data-theme={theme}
      style={{
        ...style,
        padding: 24,
        borderRadius: 'var(--nixa-radius-lg)',
        background: 'var(--nixa-color-surface)',
        color: 'var(--nixa-color-text)',
      }}
    >
      <Stack gap={5}>
        <Stack direction="row" gap={4} align="center" wrap>
          <Button variant="primary">Save changes</Button>
          <Button variant="soft">Preview</Button>
          <Link href="#use-your-brand-colour">Read the guide</Link>
          <Switch label="Notifications" defaultChecked />
          <Checkbox label="Remember me" defaultChecked />
        </Stack>
        <ProgressBar value={60} aria-label={`Storage used, ${theme}`} />
      </Stack>
    </div>
  );
}

export function DarkDemo() {
  return (
    <div
      data-theme="dark"
      style={{
        padding: 24,
        background: 'var(--nixa-color-surface)',
        color: 'var(--nixa-color-text)',
      }}
    >
      <Stack direction="row" gap={3}>
        <Button variant="primary">Always dark</Button>
        <Button variant="outline">Outline</Button>
      </Stack>
    </div>
  );
}
