import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const meta: Meta<typeof Input> = {
  title: 'Components/Forms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['outline', 'filled', 'ghost', 'underline'] },
    radius: { control: 'select', options: [undefined, 'none', 'sm', 'md', 'lg', 'full'] },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    startAdornment: { table: { disable: true } },
    endAdornment: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

const stack = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '1rem',
  minWidth: '18rem',
};

export const Playground: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={stack}>
      <Input variant="outline" label="Outline" placeholder="Hairline border" />
      <Input variant="filled" label="Filled" placeholder="Muted surface" />
      <Input variant="ghost" label="Ghost" placeholder="Chrome on hover only" />
      <Input variant="underline" label="Underline" placeholder="Bottom rule only" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <Input size="sm" label="Small" placeholder="32px control" />
      <Input size="md" label="Medium" placeholder="36px control" />
      <Input size="lg" label="Large" placeholder="40px control" />
    </div>
  ),
};

export const WithAdornments: Story = {
  render: () => (
    <div style={stack}>
      <Input startAdornment={<SearchIcon />} placeholder="Search components…" />
      <Input label="Price" startAdornment="$" endAdornment="USD" placeholder="0.00" />
      <Input label="Website" startAdornment="https://" placeholder="nixa-ui.dev" />
    </div>
  ),
};

export const WithHint: Story = {
  args: {
    label: 'Username',
    placeholder: 'johndoe',
    hint: 'Must be unique and at least 3 characters.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    error: 'Password must be at least 8 characters.',
  },
};

export const Required: Story = {
  args: {
    label: 'Workspace name',
    placeholder: 'Acme Inc.',
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled field',
    value: 'Read only value',
    disabled: true,
  },
};

/**
 * Field metrics and colors resolve through `--nixa-field-*` custom properties,
 * set via `fieldStyle` — no class overrides or specificity juggling required.
 */
export const CustomStyling: Story = {
  render: () => (
    <div style={stack}>
      <Input placeholder="Pill shaped" startAdornment={<SearchIcon />} radius="full" fullWidth />
      <Input
        label="Custom accent"
        placeholder="Focus me"
        fullWidth
        fieldStyle={
          {
            '--nixa-field-border-focus': '#22c55e',
            '--nixa-field-ring': 'rgba(34, 197, 94, 0.35)',
          } as CSSProperties
        }
      />
      <Input
        label="Custom metrics"
        placeholder="48px tall, square corners"
        fullWidth
        fieldStyle={
          {
            '--nixa-field-height': '3rem',
            '--nixa-field-radius': '0.25rem',
            '--nixa-field-padding-x': '1rem',
          } as CSSProperties
        }
      />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    label: 'Full width',
    placeholder: 'Stretches to container',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};
