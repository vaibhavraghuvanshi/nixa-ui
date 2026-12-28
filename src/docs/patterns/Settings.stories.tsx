import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Dialog,
  DialogConfirmFooter,
  Input,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  Text,
  ToastProvider,
  useDisclosure,
  useToast,
} from '../../index';

const meta: Meta = {
  title: 'Patterns/Settings',
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

function SettingsPage() {
  const { toast } = useToast();
  const confirm = useDisclosure();

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1rem' }}>
      <Stack gap={6}>
        <Card padding="none">
          <CardHeader>Profile</CardHeader>
          <CardBody>
            <Stack gap={5}>
              <Input label="Display name" defaultValue="Amara Osei" fullWidth />
              <Select
                label="Time zone"
                fullWidth
                defaultValue="london"
                options={[
                  { value: 'london', label: 'London' },
                  { value: 'lagos', label: 'Lagos' },
                  { value: 'tokyo', label: 'Tokyo' },
                ]}
              />
            </Stack>
          </CardBody>
          <CardFooter divided align="end">
            <Button
              variant="primary"
              onClick={() => toast({ title: 'Profile saved', variant: 'success' })}
            >
              Save
            </Button>
          </CardFooter>
        </Card>
        <Card padding="none">
          <CardHeader>Notifications</CardHeader>
          <CardBody>
            <Stack gap={5}>
              <Switch label="Mentions" description="When someone uses your name" defaultChecked />
              <Switch label="Weekly summary" description="Every Monday morning" />
              <RadioGroup label="Send them by" name="channel" defaultValue="email">
                <Radio value="email" label="Email" />
                <Radio value="push" label="Push notification" />
              </RadioGroup>
            </Stack>
          </CardBody>
        </Card>
        <Card padding="none">
          <CardHeader>Delete account</CardHeader>
          <CardBody>
            <Text color="muted">This removes your projects and files for good.</Text>
          </CardBody>
          <CardFooter divided align="end">
            <Button variant="destructive" onClick={confirm.open}>
              Delete account
            </Button>
          </CardFooter>
        </Card>
      </Stack>
      <Dialog
        open={confirm.isOpen}
        onClose={confirm.close}
        title="Delete your account?"
        description="Your projects and files will be removed. This can't be undone."
        footer={
          <DialogConfirmFooter
            destructive
            confirmLabel="Delete account"
            onCancel={confirm.close}
            onConfirm={() => {
              confirm.close();
              toast({ title: 'Account deleted' });
            }}
          />
        }
      />
    </div>
  );
}

/** Switches act at once. Text fields wait for Save. Deleting asks first. */
export const Settings: Story = {
  render: () => (
    <ToastProvider>
      <SettingsPage />
    </ToastProvider>
  ),
};
