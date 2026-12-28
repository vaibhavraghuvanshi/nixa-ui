import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../Input';
import { CopyButton } from './CopyButton';

const meta: Meta<typeof CopyButton> = {
  title: 'Components/Buttons/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Default: Story = { args: { value: 'npm install' } };

export const WithText: Story = {
  args: {
    value: 'https://example.com/invite/8f2k',
    children: 'Copy invite link',
    variant: 'outline',
    size: 'md',
  },
};

export const BesideAValue: Story = {
  render: () => (
    <Input
      label="API endpoint"
      readOnly
      defaultValue="https://api.example.com/v1"
      endAdornment={
        <CopyButton size="xs" value="https://api.example.com/v1" label="Copy endpoint" />
      }
    />
  ),
};
