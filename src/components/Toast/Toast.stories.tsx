import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Stack } from '../Stack';
import { Toast } from './Toast';
import { ToastProvider } from './ToastProvider';
import { useToast } from './useToast';

const meta: Meta<typeof Toast> = {
  title: 'Components/Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  args: {
    title: 'Saved',
    description: 'Your changes have been saved.',
    variant: 'success',
  },
};

export const WithDismiss: Story = {
  args: {
    title: 'Update available',
    description: 'A new version is ready to install.',
    variant: 'info',
    onDismiss: () => undefined,
  },
};

function Triggers() {
  const { toast } = useToast();
  const variants = ['info', 'success', 'warning', 'danger'] as const;
  return (
    <Stack direction="row" gap={2} wrap>
      {variants.map((variant) => (
        <Button
          key={variant}
          variant="outline"
          onClick={() => toast({ title: `This is ${variant}`, variant })}
        >
          {variant}
        </Button>
      ))}
    </Stack>
  );
}

/** Put one `ToastProvider` around the app, then call `toast` from anywhere. */
export const WithProvider: Story = {
  render: () => (
    <ToastProvider>
      <Triggers />
    </ToastProvider>
  ),
};

function UndoDemo() {
  const { toast } = useToast();
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: 'Project archived',
          action: { label: 'Undo', onClick: () => toast({ title: 'Project restored' }) },
        })
      }
    >
      Archive project
    </Button>
  );
}

/** Offer an undo instead of asking people to confirm. */
export const WithAction: Story = {
  render: () => (
    <ToastProvider>
      <UndoDemo />
    </ToastProvider>
  ),
};

function PromiseDemo() {
  const { promise } = useToast();
  const save = () => new Promise((resolve) => setTimeout(resolve, 1500));
  return (
    <Button
      variant="outline"
      onClick={() =>
        promise(save(), {
          loading: 'Saving changes',
          success: 'Changes saved',
          error: 'Could not save. Try again.',
        })
      }
    >
      Save changes
    </Button>
  );
}

/** One toast that follows a request from start to finish. */
export const FollowAPromise: Story = {
  render: () => (
    <ToastProvider>
      <PromiseDemo />
    </ToastProvider>
  ),
};
