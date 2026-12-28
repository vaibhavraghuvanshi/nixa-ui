import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Components/Forms/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  args: {
    label: 'Upload document',
  },
};

export const Multiple: Story = {
  args: {
    label: 'Upload images',
    multiple: true,
    accept: 'image/*',
  },
};

export const WithError: Story = {
  args: {
    label: 'Upload resume',
    accept: '.pdf,.doc,.docx',
    error: 'File is required.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Upload',
    disabled: true,
  },
};
