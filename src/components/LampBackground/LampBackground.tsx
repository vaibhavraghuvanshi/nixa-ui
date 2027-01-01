import { forwardRef, type HTMLAttributes } from 'react';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import styles from './LampBackground.module.css';

export type LampBackgroundProps = HTMLAttributes<HTMLDivElement>;

/** A lamp at the top that opens once when it comes into view. */
export const LampBackground = forwardRef<HTMLDivElement, LampBackgroundProps>(
  ({ className, children, ...rest }, ref) => {
    const [viewRef, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.2 });
    const rootRef = useMergedRefs(ref, viewRef);
    return (
      <div
        ref={rootRef}
        className={cn(styles.root, className)}
        data-shown={inView || undefined}
        {...rest}
      >
        <div className={styles.layer} aria-hidden="true">
          <span className={styles.cone} />
          <span className={styles.bar} />
        </div>
        {children}
      </div>
    );
  },
);

LampBackground.displayName = 'LampBackground';
