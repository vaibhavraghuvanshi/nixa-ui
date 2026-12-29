import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export type ChipVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

export type ChipProps = Omit<HTMLAttributes<HTMLSpanElement>, 'onSelect'> & {
  /** Colour and meaning. */
  variant?: ChipVariant;
  /** Shows the chip as chosen. */
  selected?: boolean;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Makes the chip a toggle. Called with the next selected state. */
  onSelect?: (selected: boolean) => void;
  /** Shows a remove button. */
  onRemove?: () => void;
  /** Accessible name of the remove button. Include the item: `Remove React`. */
  removeLabel?: string;
  /** Content rendered before the label. */
  leftIcon?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export type ChipRemoveButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;
