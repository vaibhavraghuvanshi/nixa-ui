import { forwardRef } from 'react';
import { Backdrop, type MovingBackgroundProps } from '../../internal/Backdrop';
import { cn } from '../../utils/cn';
import styles from './WavesBackground.module.css';

export type WavesBackgroundProps = MovingBackgroundProps;

/** Two identical halves, so moving by one half starts over without a jump. */
const wave = (height: number) =>
  `M0 100C240 ${100 - height} 480 ${100 - height} 720 100S1200 ${100 + height} 1440 100S1920 ${100 - height} 2160 100S2640 ${100 + height} 2880 100V240H0Z`;

const layer = (
  <div className={styles.water}>
    {[70, 50, 34].map((height, index) => (
      <svg
        key={height}
        className={cn(styles.wave, styles[`wave${index + 1}`])}
        viewBox="0 0 2880 240"
        preserveAspectRatio="none"
      >
        <path d={wave(height)} fill="currentColor" />
      </svg>
    ))}
  </div>
);

/** Waves that roll along the bottom, behind content. */
export const WavesBackground = forwardRef<HTMLDivElement, WavesBackgroundProps>(
  ({ className, ...rest }, ref) => (
    <Backdrop ref={ref} className={cn(styles.root, className)} layer={layer} {...rest} />
  ),
);

WavesBackground.displayName = 'WavesBackground';
