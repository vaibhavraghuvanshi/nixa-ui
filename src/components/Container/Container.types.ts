import type { HTMLAttributes, ReactNode } from 'react';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: ContainerSize;
  centered?: boolean;
  className?: string;
  children?: ReactNode;
};
