import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Collapse } from './Collapse';
import { Button } from '../Button';

const meta: Meta<typeof Collapse> = {
  title: 'Components/Display/Collapse',
  component: Collapse,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Collapse>;

export const Default: Story = {
  render: function DefaultExample() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen((prev) => !prev)}>{open ? 'Hide' : 'Show'}</Button>
        <Collapse open={open}>
          <p style={{ marginTop: '1rem' }}>Collapsible content area.</p>
        </Collapse>
      </div>
    );
  },
};

export const Open: Story = {
  args: {
    open: true,
    children: 'Always visible when open prop is true.',
  },
};
