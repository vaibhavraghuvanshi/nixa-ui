import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './PatternBackground.module.css';

export interface PatternBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  /** What to draw. */
  pattern?: 'dots' | 'grid' | 'lines';
  /** Pixels between dots or lines. */
  size?: number;
  /** Where the pattern fades away. */
  fade?: 'none' | 'edges' | 'bottom';
}

/** Dots, a grid or slanted lines behind content. */
export const PatternBackground = forwardRef<HTMLDivElement, PatternBackgroundProps>(
  ({ pattern = 'dots', size = 24, fade = 'edges', className, style, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(styles.root, className)}
      style={{ '--nixa-pattern-size': `${size}px`, ...style } as CSSProperties}
      {...rest}
    >
      <div className={cn(styles.layer, styles[pattern], styles[fade])} aria-hidden="true" />
      {children}
    </div>
  ),
);

PatternBackground.displayName = 'PatternBackground';
