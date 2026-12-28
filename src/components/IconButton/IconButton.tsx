import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import {
  buttonBaseClass,
  buttonRadiusClass,
  buttonSizeClass,
  buttonSlotClass,
  buttonVariantClass,
} from '../Button/buttonClasses';
import type { IconButtonProps } from './IconButton.types';
import styles from './IconButton.module.css';

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      variant = 'outline',
      size = 'md',
      radius,
      loading = false,
      elevated = false,
      disabled,
      className,
      children,
      type = 'button',
      'aria-label': ariaLabel,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        aria-label={ariaLabel}
        className={cn(
          buttonBaseClass,
          buttonVariantClass[variant],
          buttonSizeClass[size],
          buttonSlotClass.iconOnly,
          radius && buttonRadiusClass[radius],
          elevated && buttonSlotClass.elevated,
          loading && buttonSlotClass.isLoading,
          styles.iconButton,
          className,
        )}
        disabled={isDisabled}
        data-variant={variant}
        data-size={size}
        data-loading={loading || undefined}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading ? (
          <span className={buttonSlotClass.spinner} aria-hidden="true" />
        ) : (
          <span className={cn(buttonSlotClass.icon, styles.icon)}>{children}</span>
        )}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';

export type { IconButtonProps, ButtonVariant, ButtonSize } from './IconButton.types';
