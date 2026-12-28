import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Input } from '../Input';
import { Stack } from '../Stack';
import { Popover } from './Popover';

const meta: Meta<typeof Popover> = {
  title: 'Components/Display/Popover',
  component: Popover,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: () => (
    <Popover trigger={<Button variant="outline">Share</Button>} title="Share this page">
      {({ close }) => (
        <Stack gap={3}>
          <Input label="Email" type="email" placeholder="name@example.com" fullWidth />
          <Button variant="primary" fullWidth onClick={close}>
            Send invite
          </Button>
        </Stack>
      )}
    </Popover>
  ),
};

/** The preferred side. It flips when there is no room. */
export const Placement: Story = {
  render: () => (
    <Stack direction="row" gap={3}>
      {(['top', 'right', 'bottom', 'left'] as const).map((placement) => (
        <Popover
          key={placement}
          placement={placement}
          aria-label={placement}
          trigger={<Button variant="outline">{placement}</Button>}
        >
          Opens on the {placement}
        </Popover>
      ))}
    </Stack>
  ),
};
