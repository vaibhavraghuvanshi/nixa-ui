import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Drawer } from './Drawer';
import type { DrawerSide } from './Drawer.types';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Navigation/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

function DrawerDemo({ side = 'right' }: { side?: DrawerSide }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: '2rem' }}>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} side={side} title="Drawer title">
        <p style={{ margin: 0 }}>Drawer content slides in from the {side}.</p>
      </Drawer>
    </div>
  );
}

export const Right: Story = {
  render: () => <DrawerDemo side="right" />,
};

export const Left: Story = {
  render: () => <DrawerDemo side="left" />,
};

export const Open: Story = {
  // Covers the page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '24rem' } } },
  args: {
    open: true,
    onClose: () => undefined,
    title: 'Open drawer',
    children: 'Drawer content goes here.',
    side: 'right',
  },
};
