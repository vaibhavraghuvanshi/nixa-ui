import type { ButtonRadius, ButtonSize, ButtonVariant } from './Button.types';
import styles from './Button.module.css';

/**
 * Shared class maps so every button-like component (Button, IconButton,
 * ToggleButton, LinkButton, LoadingButton) resolves the same variant, size,
 * and radius tokens instead of maintaining parallel stylesheets.
 */

export const buttonBaseClass = styles.button;

export const buttonVariantClass: Record<ButtonVariant, string> = {
  default: styles.default,
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.outline,
  ghost: styles.ghost,
  soft: styles.soft,
  destructive: styles.destructive,
  danger: styles.destructive,
  success: styles.success,
  link: styles.link,
};

export const buttonSizeClass: Record<ButtonSize, string> = {
  xs: styles.xs,
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
};

export const buttonRadiusClass: Record<ButtonRadius, string> = {
  none: styles.radiusNone,
  sm: styles.radiusSm,
  md: styles.radiusMd,
  lg: styles.radiusLg,
  full: styles.radiusFull,
};

export const buttonSlotClass = {
  icon: styles.icon,
  spinner: styles.spinner,
  iconOnly: styles.iconOnly,
  fullWidth: styles.fullWidth,
  elevated: styles.elevated,
  isLoading: styles.isLoading,
};
