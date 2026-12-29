import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollToTop } from './ScrollToTop';

const meta: Meta<typeof ScrollToTop> = {
  title: 'Components/Utilities/ScrollToTop',
  component: ScrollToTop,
  tags: ['autodocs'],
  // Acts on the whole page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '18rem' } } },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '200vh', padding: '1rem' }}>
        <p>Scroll down to reveal the button.</p>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ScrollToTop>;

export const Default: Story = {
  args: {
    threshold: 300,
  },
};

export const LowThreshold: Story = {
  args: {
    threshold: 100,
  },
};
