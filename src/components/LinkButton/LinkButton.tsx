import { forwardRef } from 'react';
import { safeHref, safeRel } from '../../internal/url';
import { cn } from '../../utils/cn';
import {
  buttonBaseClass,
  buttonRadiusClass,
  buttonSizeClass,
  buttonSlotClass,
  buttonVariantClass,
} from '../Button/buttonClasses';
import type { LinkButtonProps } from './LinkButton.types';
import styles from './LinkButton.module.css';

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  (
    {
      href,
      variant = 'default',
      size = 'md',
      radius,
      fullWidth = false,
      elevated = false,
      leftIcon,
      rightIcon,
      disabled = false,
      external = false,
      className,
      children,
      target,
      rel,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const resolvedTarget = external ? '_blank' : target;
    const resolvedRel = safeRel(resolvedTarget, rel);

    return (
      <a
        ref={ref}
        // Without an href a disabled link can't be followed from the keyboard either
        href={disabled ? undefined : safeHref(href)}
        target={resolvedTarget}
        rel={resolvedRel}
        className={cn(
          buttonBaseClass,
          buttonVariantClass[variant],
          buttonSizeClass[size],
          radius && buttonRadiusClass[radius],
          elevated && buttonSlotClass.elevated,
          fullWidth && buttonSlotClass.fullWidth,
          styles.linkButton,
          disabled && styles.disabled,
          className,
        )}
        data-variant={variant}
        data-size={size}
        role={disabled ? 'link' : undefined}
        aria-disabled={disabled || undefined}
        onClick={disabled ? undefined : onClick}
        tabIndex={disabled ? -1 : rest.tabIndex}
        {...rest}
      >
        {leftIcon && (
          <span className={buttonSlotClass.icon} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span className={buttonSlotClass.icon} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </a>
    );
  },
);

LinkButton.displayName = 'LinkButton';

export type { LinkButtonProps, ButtonVariant, ButtonSize } from './LinkButton.types';
