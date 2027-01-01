import { forwardRef, useMemo, type CSSProperties } from 'react';
import { Backdrop, type MovingBackgroundProps } from '../../internal/Backdrop';
import { seededRandom } from '../../internal/random';
import { cn } from '../../utils/cn';
import styles from './Meteors.module.css';

export interface MeteorsProps extends MovingBackgroundProps {
  /** How many. */
  count?: number;
  /** Any number. Another one scatters them differently. */
  seed?: number;
}

/** Streaks of light that fall behind content. */
export const Meteors = forwardRef<HTMLDivElement, MeteorsProps>(
  ({ count = 14, seed = 1, className, ...rest }, ref) => {
    const meteors = useMemo(() => {
      const random = seededRandom(seed);
      return Array.from({ length: count }, (_, index) => {
        const duration = 4 + random() * 6;
        return (
          <span
            key={index}
            className={styles.meteor}
            style={
              {
                // Spread evenly, then nudged, so they never fall in one clump
                left: `${(((index + random()) / count) * 130).toFixed(2)}%`,
                '--length': `${(3 + random() * 5).toFixed(1)}rem`,
                animationDelay: `-${(random() * duration).toFixed(2)}s`,
                animationDuration: `${duration.toFixed(2)}s`,
              } as CSSProperties
            }
          />
        );
      });
    }, [count, seed]);
    return <Backdrop ref={ref} className={cn(styles.root, className)} layer={meteors} {...rest} />;
  },
);

Meteors.displayName = 'Meteors';
