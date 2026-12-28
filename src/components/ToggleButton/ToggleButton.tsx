import { forwardRef } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cn } from '../../utils/cn';
import { buttonBaseClass, buttonSizeClass, buttonSlotClass } from '../Button/buttonClasses';
import { composeHandlers } from '../../utils/compose';
import type { ToggleButtonProps } from './ToggleButton.types';
import styles from './ToggleButton.module.css';

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      pressed: pressedProp,
      defaultPressed = false,
      onPressedChange,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      onClick,
      ...rest
    },
    ref,
  ) => {
    const [isPressed, setPressed] = useControllableState({
      value: pressedProp,
      defaultValue: defaultPressed,
      onChange: onPressedChange,
    });

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          buttonBaseClass,
          buttonSizeClass[size],
          styles.toggle,
          fullWidth && buttonSlotClass.fullWidth,
          className,
        )}
        disabled={disabled}
        aria-pressed={isPressed}
        data-variant={variant}
        data-size={size}
        data-pressed={isPressed}
        onClick={composeHandlers(onClick, () => setPressed(!isPressed))}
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
      </button>
    );
  },
);

ToggleButton.displayName = 'ToggleButton';

export type { ToggleButtonProps, ButtonVariant, ButtonSize } from './ToggleButton.types';
