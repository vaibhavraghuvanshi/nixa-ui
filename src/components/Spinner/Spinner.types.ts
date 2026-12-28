import type { HTMLAttributes } from 'react';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export type SpinnerColor = 'primary' | 'secondary' | 'current';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Spinner size. */
  size?: SpinnerSize;
  /** Accessible label. Defaults to "Loading". */
  label?: string;
  /** Whether the label is visible. Defaults to false (screen-reader only). */
  labelVisible?: boolean;
  /** Spinner color. */
  color?: SpinnerColor;
}
