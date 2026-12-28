import { forwardRef } from 'react';
import { Input } from '../Input';
import type { EmailInputProps } from './EmailInput.types';

export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>((props, ref) => (
  <Input ref={ref} type="email" inputMode="email" autoComplete="email" {...props} />
));

EmailInput.displayName = 'EmailInput';

export type { EmailInputProps } from './EmailInput.types';
