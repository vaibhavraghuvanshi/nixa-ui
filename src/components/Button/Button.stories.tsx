import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
  </svg>
);

const meta: Meta<typeof Button> = {
  title: 'Components/Buttons/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'outline',
        'ghost',
        'soft',
        'destructive',
        'success',
        'link',
      ],
    },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    radius: { control: 'inline-radio', options: [undefined, 'none', 'sm', 'md', 'lg', 'full'] },
    loading: { control: 'boolean' },
    iconOnly: { control: 'boolean' },
    elevated: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    leftIcon: { table: { disable: true } },
    rightIcon: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

const row = {
  display: 'flex',
  flexWrap: 'wrap' as const,
  alignItems: 'center',
  gap: '0.75rem',
};

export const Playground: Story = {
  args: {
    children: 'Continue',
    variant: 'default',
    size: 'md',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Button variant="default">Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={row}>
      <Button leftIcon={<PlusIcon />}>New project</Button>
      <Button variant="outline" rightIcon={<ArrowRightIcon />}>
        Continue
      </Button>
      <Button variant="destructive" leftIcon={<TrashIcon />}>
        Delete
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <div style={row}>
      <Button iconOnly size="sm" variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button iconOnly variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button iconOnly variant="ghost" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button iconOnly radius="full" variant="default" aria-label="Add">
        <PlusIcon />
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={row}>
      <Button>Default</Button>
      <Button loading loadingText="Saving…">
        Save
      </Button>
      <Button loading iconOnly aria-label="Loading" />
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Disabled outline
      </Button>
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={row}>
      <Button radius="none">None</Button>
      <Button radius="sm">Small</Button>
      <Button radius="md">Medium</Button>
      <Button radius="lg">Large</Button>
      <Button radius="full">Full</Button>
    </div>
  ),
};

export const Elevated: Story = {
  render: () => (
    <div style={row}>
      <Button elevated variant="default">
        Elevated
      </Button>
      <Button elevated variant="primary">
        Elevated primary
      </Button>
      <Button variant="default">Flat</Button>
    </div>
  ),
};

/**
 * Every visual property resolves through a `--nixa-button-*` custom property,
 * so a single instance can be re-skinned without overriding class rules.
 */
export const CustomStyling: Story = {
  render: () => (
    <div style={row}>
      <Button
        style={
          {
            '--nixa-button-bg': 'linear-gradient(135deg, #6366f1, #a855f7)',
            '--nixa-button-bg-hover': 'linear-gradient(135deg, #4f46e5, #9333ea)',
            '--nixa-button-fg': '#ffffff',
            '--nixa-button-radius': '999px',
            '--nixa-button-padding-x': '1.25rem',
          } as CSSProperties
        }
      >
        Gradient
      </Button>
      <Button
        variant="outline"
        style={
          {
            '--nixa-button-border': '#22c55e',
            '--nixa-button-fg': 'var(--nixa-color-success-text)',
            '--nixa-button-bg-hover': 'rgba(34, 197, 94, 0.12)',
            '--nixa-button-ring': 'rgba(34, 197, 94, 0.4)',
          } as CSSProperties
        }
      >
        Custom accent
      </Button>
      <Button
        style={
          {
            '--nixa-button-height': '3.25rem',
            '--nixa-button-font-size': '1rem',
            '--nixa-button-radius': '0.25rem',
          } as CSSProperties
        }
      >
        Custom metrics
      </Button>
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    children: 'Create account',
    fullWidth: true,
    variant: 'default',
  },
  parameters: { layout: 'padded' },
};

export const ButtonGroup: Story = {
  name: 'Real-world: form actions',
  render: () => (
    <div style={{ ...row, justifyContent: 'flex-end', minWidth: '22rem' }}>
      <Button variant="ghost">Cancel</Button>
      <Button variant="outline">Save draft</Button>
      <Button variant="default" rightIcon={<ArrowRightIcon />}>
        Publish
      </Button>
    </div>
  ),
  parameters: { layout: 'padded' },
};
