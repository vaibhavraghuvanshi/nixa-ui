import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormField } from './FormField';

const meta: Meta<typeof FormField> = {
  title: 'Components/Forms/FormField',
  component: FormField,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FormField>;

/** Any control works, as long as it accepts `id` and the ARIA attributes. */
export const Default: Story = {
  args: {
    label: 'Accent colour',
    hint: 'Used for buttons and links',
    children: <input type="color" defaultValue="#4f46e5" style={{ width: 64, height: 36 }} />,
  },
};

export const WithError: Story = {
  args: {
    label: 'Start time',
    error: 'Choose a time after 9:00',
    required: true,
    children: <input type="time" defaultValue="08:30" />,
  },
};

/** Take the props yourself when the control needs them somewhere else. */
export const RenderFunction: Story = {
  args: {
    label: 'Attachment',
    children: ({ id, ...aria }) => (
      <div>
        <input id={id} type="file" {...aria} />
      </div>
    ),
  },
};
