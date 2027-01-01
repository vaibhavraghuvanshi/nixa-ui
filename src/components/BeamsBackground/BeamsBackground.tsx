import { forwardRef, type CSSProperties } from 'react';
import { Backdrop, type MovingBackgroundProps } from '../../internal/Backdrop';
import { cn } from '../../utils/cn';
import styles from './BeamsBackground.module.css';

export type BeamsBackgroundProps = MovingBackgroundProps;

const paths = Array.from({ length: 17 }, (_, index) => {
  const shift = index * 90 - 720;
  return `M${-60 + shift} -20C${80 + shift} 180 ${420 + shift} 120 ${500 + shift} 260S${760 + shift} 400 ${980 + shift} 440`;
});

const layer = (
  <svg className={styles.lines} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
    {paths.map((d, index) => (
      <g key={d}>
        <path className={styles.line} d={d} />
        <path
          className={styles.beam}
          d={d}
          pathLength={1}
          style={
            {
              // Steps that don't divide evenly keep neighbours out of step
              animationDelay: `-${(index * 2.7) % 9}s`,
              animationDuration: `${6 + ((index * 5) % 7)}s`,
            } as CSSProperties
          }
        />
      </g>
    ))}
  </svg>
);

/** Thin curves with light running along them. */
export const BeamsBackground = forwardRef<HTMLDivElement, BeamsBackgroundProps>(
  ({ className, ...rest }, ref) => (
    <Backdrop ref={ref} className={cn(styles.root, className)} layer={layer} {...rest} />
  ),
);

BeamsBackground.displayName = 'BeamsBackground';
