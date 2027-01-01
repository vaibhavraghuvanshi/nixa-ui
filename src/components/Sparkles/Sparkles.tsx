import { forwardRef, useMemo, type CSSProperties } from 'react';
import { Backdrop, type MovingBackgroundProps } from '../../internal/Backdrop';
import { seededRandom } from '../../internal/random';
import { cn } from '../../utils/cn';
import styles from './Sparkles.module.css';

export interface SparklesProps extends MovingBackgroundProps {
  /** How many. */
  count?: number;
  /** Any number. Another one scatters them differently. */
  seed?: number;
}

/** Small lights that twinkle behind content. */
export const Sparkles = forwardRef<HTMLDivElement, SparklesProps>(
  ({ count = 50, seed = 1, className, ...rest }, ref) => {
    const sparkles = useMemo(() => {
      const random = seededRandom(seed);
      return Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={styles.sparkle}
          style={
            {
              left: `${(random() * 100).toFixed(2)}%`,
              top: `${(random() * 100).toFixed(2)}%`,
              '--size': `${(1.5 + random() * 2.5).toFixed(1)}px`,
              // Negative, so they are already out of step at the start
              animationDelay: `-${(random() * 6).toFixed(2)}s`,
              animationDuration: `${(2.5 + random() * 3.5).toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ));
    }, [count, seed]);
    return <Backdrop ref={ref} className={cn(styles.root, className)} layer={sparkles} {...rest} />;
  },
);

Sparkles.displayName = 'Sparkles';
