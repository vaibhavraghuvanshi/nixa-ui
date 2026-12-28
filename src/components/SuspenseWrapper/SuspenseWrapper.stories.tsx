import type { Meta, StoryObj } from '@storybook/react-vite';
import { SuspenseWrapper } from './SuspenseWrapper';

const meta: Meta<typeof SuspenseWrapper> = {
  title: 'Components/Utilities/SuspenseWrapper',
  component: SuspenseWrapper,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SuspenseWrapper>;

function LazyContent() {
  return <p>Loaded content</p>;
}

export const Default: Story = {
  render: () => (
    <SuspenseWrapper>
      <LazyContent />
    </SuspenseWrapper>
  ),
};

export const CustomFallback: Story = {
  render: () => (
    <SuspenseWrapper fallback={<p>Custom loading…</p>}>
      <LazyContent />
    </SuspenseWrapper>
  ),
};
