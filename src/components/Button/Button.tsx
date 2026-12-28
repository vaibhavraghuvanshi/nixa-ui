import { cloneElement, forwardRef, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Slot } from '../../internal/Slot';
import { cn } from '../../utils/cn';
import type { ButtonProps } from './Button.types';
import {
  buttonBaseClass,
  buttonRadiusClass,
  buttonSizeClass,
  buttonSlotClass,
  buttonVariantClass,
} from './buttonClasses';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'default',
      size = 'md',
      radius,
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      iconOnly = false,
      elevated = false,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      asChild = false,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const label = loading && loadingText ? loadingText : children;

    const shared = {
      className: cn(
        buttonBaseClass,
        buttonVariantClass[variant],
        buttonSizeClass[size],
        radius && buttonRadiusClass[radius],
        iconOnly && buttonSlotClass.iconOnly,
        elevated && buttonSlotClass.elevated,
        fullWidth && buttonSlotClass.fullWidth,
        loading && buttonSlotClass.isLoading,
        className,
      ),
      'data-variant': variant,
      'data-size': size,
      'data-loading': loading || undefined,
      'aria-busy': loading || undefined,
      ...rest,
    };

    const content = (inner: ReactNode) => (
      <>
        {loading && <span className={buttonSlotClass.spinner} aria-hidden="true" />}
        {!loading && leftIcon && (
          <span className={buttonSlotClass.icon} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {inner}
        {!loading && rightIcon && (
          <span className={buttonSlotClass.icon} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </>
    );

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<{ children?: ReactNode }>;
      return (
        <Slot
          ref={ref as React.Ref<HTMLElement>}
          {...shared}
          aria-disabled={isDisabled || undefined}
          tabIndex={isDisabled ? -1 : rest.tabIndex}
        >
          {cloneElement(child, undefined, content(child.props.children))}
        </Slot>
      );
    }

    return (
      <button ref={ref} type={type} disabled={isDisabled} {...shared}>
        {content(label)}
      </button>
    );
  },
);

Button.displayName = 'Button';

export type { ButtonProps, ButtonVariant, ButtonSize, ButtonRadius } from './Button.types';
