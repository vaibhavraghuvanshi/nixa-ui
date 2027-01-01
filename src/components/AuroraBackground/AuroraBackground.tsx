import { forwardRef } from 'react';
import { Backdrop, type MovingBackgroundProps } from '../../internal/Backdrop';
import { cn } from '../../utils/cn';
import styles from './AuroraBackground.module.css';

export type AuroraBackgroundProps = MovingBackgroundProps;

const layer = (
  <div className={styles.sky}>
    <span className={cn(styles.band, styles.first)} />
    <span className={cn(styles.band, styles.second)} />
    <span className={cn(styles.band, styles.third)} />
  </div>
);

/** Soft bands of colour that drift behind content. */
export const AuroraBackground = forwardRef<HTMLDivElement, AuroraBackgroundProps>(
  ({ className, ...rest }, ref) => (
    <Backdrop ref={ref} className={cn(styles.root, className)} layer={layer} {...rest} />
  ),
);

AuroraBackground.displayName = 'AuroraBackground';
