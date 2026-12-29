import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';

export type IconSize = 'sm' | 'md' | 'lg';
export type IconColor = 'default' | 'muted' | 'inverse' | 'danger' | 'success' | 'warning' | 'info';

export type IconProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** A named size, or a number of pixels. */
  size?: IconSize | number;
  /** Accessible name. Without one, the icon is hidden from screen readers. */
  label?: string;
  color?: IconColor;
  className?: string;
  children: ReactElement;
};

export type IconSizeValue = string;

export function resolveIconSize(size: IconSize | number = 'md'): IconSizeValue {
  if (typeof size === 'number') return `${size}px`;
  const map: Record<IconSize, string> = {
    sm: '1rem',
    md: '1.25rem',
    lg: '1.5rem',
  };
  return map[size];
}

export type IconChildProps = {
  children?: ReactNode;
  style?: CSSProperties;
  width?: string | number;
  height?: string | number;
  'aria-hidden'?: boolean;
};
