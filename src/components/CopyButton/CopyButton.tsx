import { forwardRef } from 'react';
import { useClipboard } from '../../hooks/useClipboard';
import { CheckIcon, CopyIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import { Button, type ButtonProps } from '../Button';
import styles from './CopyButton.module.css';

export interface CopyButtonProps extends Omit<ButtonProps, 'value' | 'onCopy' | 'asChild'> {
  /** Text to copy. */
  value: string;
  /** Accessible name before copying. */
  label?: string;
  /** Accessible name for a moment afterwards. */
  copiedLabel?: string;
  /** Called with the text once it is on the clipboard. */
  onCopied?: (value: string) => void;
}

/** Copies text and confirms it. Shows an icon alone unless given children. */
export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      label = 'Copy',
      copiedLabel = 'Copied',
      onCopied,
      variant = 'ghost',
      size = 'sm',
      onClick,
      children,
      ...rest
    },
    ref,
  ) => {
    const { copied, copy } = useClipboard();
    const icon = (
      <span key={String(copied)} className={cn(styles.icon, copied && styles.copied)}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </span>
    );

    return (
      <>
        <Button
          ref={ref}
          variant={variant}
          size={size}
          iconOnly={!children}
          leftIcon={children ? icon : undefined}
          aria-label={children ? undefined : copied ? copiedLabel : label}
          onClick={composeHandlers(onClick, async () => {
            if (await copy(value)) onCopied?.(value);
          })}
          {...rest}
        >
          {children ?? icon}
        </Button>
        <span className={styles.status} role="status">
          {copied ? copiedLabel : ''}
        </span>
      </>
    );
  },
);

CopyButton.displayName = 'CopyButton';
