import type { Meta, StoryObj } from '@storybook/react-vite';
import { LanguageSwitcher } from './LanguageSwitcher';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
];

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'Components/Utilities/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  args: {
    languages,
  },
};

export default meta;
type Story = StoryObj<typeof LanguageSwitcher>;

export const Dropdown: Story = {
  args: {
    variant: 'dropdown',
    defaultValue: 'en',
  },
};

export const Buttons: Story = {
  args: {
    variant: 'buttons',
    defaultValue: 'en',
  },
};
