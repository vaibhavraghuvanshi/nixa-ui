import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { SkeletonProps } from './Skeleton.types';
import styles from './Skeleton.module.css';

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ variant = 'text', width, height, lines = 1, className, style, ...rest }, ref) => {
    const inlineStyle = { width, height, ...style };

    if (variant === 'text' && lines > 1) {
      return (
        <div ref={ref} className={cn(styles.textGroup, className)} style={style} {...rest}>
          {Array.from({ length: lines }, (_, index) => (
            <div
              key={index}
              className={cn(styles.skeleton, styles.text)}
              style={{
                width: index === lines - 1 ? '75%' : width,
                height,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          styles.skeleton,
          variant === 'text' && styles.text,
          variant === 'circular' && styles.circular,
          variant === 'rectangular' && styles.rectangular,
          className,
        )}
        style={inlineStyle}
        {...rest}
      />
    );
  },
);

Skeleton.displayName = 'Skeleton';

export type { SkeletonProps, SkeletonVariant } from './Skeleton.types';
