import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Link } from '../Link';
import { VisuallyHidden } from './VisuallyHidden';

const meta: Meta<typeof VisuallyHidden> = {
  title: 'Components/Utilities/VisuallyHidden',
  component: VisuallyHidden,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof VisuallyHidden>;

export const Default: Story = {
  render: () => (
    <Button variant="outline">
      3<VisuallyHidden> unread messages</VisuallyHidden>
    </Button>
  ),
};

/** Tab into the frame to reveal the link. */
export const SkipLink: Story = {
  render: () => (
    <div>
      <VisuallyHidden focusable>
        <Link href="#content">Skip to content</Link>
      </VisuallyHidden>
      <p id="content">Press Tab to show the skip link.</p>
    </div>
  ),
};
