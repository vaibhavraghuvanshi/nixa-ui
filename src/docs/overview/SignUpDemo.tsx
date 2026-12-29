'use client';

import { Button, Input, Stack } from '../../index';

export function SignUpDemo() {
  return (
    <Stack gap={4} style={{ maxWidth: 320 }}>
      <Input label="Email" type="email" hint="We only use it to sign you in" fullWidth />
      <Button variant="primary">Create account</Button>
    </Stack>
  );
}
