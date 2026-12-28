import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeSwitcher } from './ThemeSwitcher';

const meta: Meta<typeof ThemeSwitcher> = {
  title: 'Components/Utilities/ThemeSwitcher',
  component: ThemeSwitcher,
  tags: ['autodocs'],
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
