import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  EmailInput,
  Heading,
  Link,
  PasswordInput,
  Stack,
  Text,
} from '../../index';

const meta: Meta = {
  title: 'Patterns/Sign In',
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

function SignInForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next = {
      email: data.get('email') ? undefined : 'Enter your email address',
      password: data.get('password') ? undefined : 'Enter your password',
    };
    setErrors(next);
    setFailed(false);
    // Take people to the first field that needs fixing
    const first = next.email ? 'email' : next.password ? 'password' : null;
    if (first) {
      form.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFailed(true);
    }, 1200);
  };

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '36rem', padding: '1.5rem' }}>
      <Card padding={8} style={{ width: '100%', maxWidth: 400, boxSizing: 'border-box' }}>
        <form onSubmit={handleSubmit} noValidate>
          <Stack gap={5}>
            <Stack gap={1}>
              <Heading as="h1" size="lg">
                Sign in
              </Heading>
              <Text color="muted">
                New here? <Link href="#sign-up">Create an account</Link>
              </Text>
            </Stack>
            {failed && (
              <Alert variant="danger" title="That email and password don't match">
                Check for typos, or reset your password.
              </Alert>
            )}
            <EmailInput name="email" label="Email" error={errors.email} fullWidth />
            <PasswordInput
              name="password"
              label="Password"
              autoComplete="current-password"
              error={errors.password}
              fullWidth
            />
            <Checkbox name="remember" label="Keep me signed in" />
            <Button type="submit" variant="primary" fullWidth loading={loading}>
              Sign in
            </Button>
          </Stack>
        </form>
      </Card>
    </div>
  );
}

/** Submit it empty to see the errors, then fill it in to see a failed attempt. */
export const SignIn: Story = { render: () => <SignInForm /> };
