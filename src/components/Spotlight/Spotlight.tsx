import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { releasePointer, trackPointer } from '../../internal/pointer';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import styles from './Spotlight.module.css';

export interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  /** Let the light follow the mouse. Otherwise it stays at the top. */
  followPointer?: boolean;
  /** Width of the light that follows the mouse. */
  size?: string;
}

/** Light from above that follows the mouse. */
export const Spotlight = forwardRef<HTMLDivElement, SpotlightProps>(
  (
    {
      followPointer = true,
      size = '32rem',
      className,
      style,
      children,
      onPointerMove,
      onPointerLeave,
      ...rest
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(styles.root, className)}
      style={{ '--nixa-spotlight-size': size, ...style } as CSSProperties}
      onPointerMove={followPointer ? composeHandlers(onPointerMove, trackPointer) : onPointerMove}
      onPointerLeave={
        followPointer ? composeHandlers(onPointerLeave, releasePointer) : onPointerLeave
      }
      {...rest}
    >
      <div className={styles.layer} aria-hidden="true">
        <span className={styles.beam} />
        {followPointer && <span className={styles.light} />}
      </div>
      {children}
    </div>
  ),
);

Spotlight.displayName = 'Spotlight';
