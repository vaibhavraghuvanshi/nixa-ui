import { forwardRef, useState } from 'react';
import { fieldStyles } from '../../internal/Field';
import { EyeIcon, EyeOffIcon } from '../../internal/icons';
import { Input } from '../Input';
import type { PasswordInputProps } from './PasswordInput.types';

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    { disabled, endAdornment, showLabel = 'Show password', hideLabel = 'Hide password', ...rest },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);

    return (
      <Input
        ref={ref}
        disabled={disabled}
        autoCapitalize="none"
        spellCheck={false}
        {...rest}
        type={visible ? 'text' : 'password'}
        endAdornment={
          <>
            {endAdornment}
            <button
              type="button"
              className={fieldStyles.action}
              onClick={() => setVisible((current) => !current)}
              disabled={disabled}
              aria-label={visible ? hideLabel : showLabel}
            >
              {visible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </>
        }
      />
    );
  },
);

PasswordInput.displayName = 'PasswordInput';

export type { PasswordInputProps } from './PasswordInput.types';
