import type { HTMLAttributes, ReactNode } from 'react';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** Maximum width. */
  size?: ContainerSize;
  /** Centre the container in its parent. */
  centered?: boolean;
  className?: string;
  children?: ReactNode;
};
