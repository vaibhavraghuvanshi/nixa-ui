import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeSwitcher } from './ThemeSwitcher';

const meta: Meta<typeof ThemeSwitcher> = {
  title: 'Components/Utilities/ThemeSwitcher',
  component: ThemeSwitcher,
  tags: ['autodocs'],
  // Acts on the whole page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '9rem' } } },
};

export default meta;
type Story = StoryObj<typeof ThemeSwitcher>;

export const Button: Story = {
  args: {
    variant: 'button',
  },
};

export const Switch: Story = {
  args: {
    variant: 'switch',
  },
};

export const Persisted: Story = {
  args: {
    persist: true,
    storageKey: 'storybook-theme',
  },
};

export const DefaultDark: Story = {
  args: {
    defaultTheme: 'dark',
  },
};
