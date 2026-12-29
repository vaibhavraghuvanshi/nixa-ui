'use client';

import { useState, type CSSProperties } from 'react';
import { Button, Checkbox, ProgressBar, SegmentedControl, Stack, Switch } from '../../index';

const brands: Record<string, CSSProperties> = {
  Indigo: {},
  Teal: {
    '--nixa-color-primary': '#0f766e',
    '--nixa-color-primary-hover': '#115e59',
    '--nixa-color-primary-active': '#134e4a',
    '--nixa-color-primary-fg': '#ffffff',
  } as CSSProperties,
  Rose: {
    '--nixa-color-primary': '#be123c',
    '--nixa-color-primary-hover': '#9f1239',
    '--nixa-color-primary-active': '#881337',
    '--nixa-color-primary-fg': '#ffffff',
  } as CSSProperties,
};

/** Changes four variables on a wrapper and nothing else. */
export function BrandDemo() {
  const [brand, setBrand] = useState('Teal');
  return (
    <Stack gap={5} style={brands[brand]}>
      <SegmentedControl
        aria-label="Brand colour"
        options={Object.keys(brands).map((value) => ({ value, label: value }))}
        value={brand}
        onChange={setBrand}
      />
      <Stack direction="row" gap={4} align="center" wrap>
        <Button variant="primary">Save changes</Button>
        <Switch label="Notifications" defaultChecked />
        <Checkbox label="Remember me" defaultChecked />
      </Stack>
      <ProgressBar value={60} aria-label="Storage used" />
    </Stack>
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
