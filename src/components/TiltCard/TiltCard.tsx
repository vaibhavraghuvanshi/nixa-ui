import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { releasePointer, trackPointer } from '../../internal/pointer';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import styles from './TiltCard.module.css';

export interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Degrees it leans at the edges. */
  maxTilt?: number;
  /** A soft light that follows the pointer. */
  glare?: boolean;
}

/** A card that leans towards the pointer. Wrap parts in `TiltCardLayer` to lift them off it. */
export const TiltCard = forwardRef<HTMLDivElement, TiltCardProps>(
  (
    {
      maxTilt = 10,
      glare = true,
      className,
      style,
      children,
      onPointerMove,
      onPointerLeave,
      ...rest
    },
    ref,
  ) => (
    // The outer box stays still, so the card can't lean away from the pointer and flicker
    <div
      ref={ref}
      className={cn(styles.root, className)}
      style={{ '--nixa-tilt-max': `${maxTilt}deg`, ...style } as CSSProperties}
      onPointerMove={composeHandlers(onPointerMove, trackPointer)}
      onPointerLeave={composeHandlers(onPointerLeave, releasePointer)}
      {...rest}
    >
      <div className={styles.card}>
        {children}
        {glare && <span className={styles.glare} aria-hidden="true" />}
      </div>
    </div>
  ),
);

TiltCard.displayName = 'TiltCard';

export interface TiltCardLayerProps extends HTMLAttributes<HTMLDivElement> {
  /** Pixels above the card while it leans. */
  depth?: number;
}

export const TiltCardLayer = forwardRef<HTMLDivElement, TiltCardLayerProps>(
  ({ depth = 30, className, style, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(styles.layer, className)}
      style={{ '--nixa-tilt-depth': `${depth}px`, ...style } as CSSProperties}
      {...rest}
    />
  ),
);

TiltCardLayer.displayName = 'TiltCardLayer';
