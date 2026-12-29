import type { CSSProperties, HTMLAttributes } from 'react';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';

export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  /** Shape of the placeholder. */
  variant?: SkeletonVariant;
  /** Any CSS width. */
  width?: CSSProperties['width'];
  /** Any CSS height. */
  height?: CSSProperties['height'];
  /** Number of text lines. */
  lines?: number;
  className?: string;
};
