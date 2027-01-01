import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useInView } from '../../hooks/useInView';
import type { PausableProps } from '../../internal/Backdrop';
import { PauseButton } from '../../internal/PauseButton';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import styles from './GradientBorder.module.css';

export interface GradientBorderProps extends HTMLAttributes<HTMLDivElement>, PausableProps {
  /** When the light goes round. `always` comes with a pause button. */
  animate?: 'hover' | 'always' | 'never';
  /** Roundness of the corners. Match it to what is inside. */
  radius?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  /** Width of the border. */
  thickness?: number;
  /** A soft glow around the outside. */
  glow?: boolean;
  /** Be as wide as the content, for buttons. */
  inline?: boolean;
  /** Seconds for one turn. */
  duration?: number;
}

/** A border with light going round it, for a card, a field or a button. */
export const GradientBorder = forwardRef<HTMLDivElement, GradientBorderProps>(
  (
    {
      animate = 'hover',
      radius = 'xl',
      thickness = 2,
      glow = false,
      inline = false,
      duration = 4,
      paused: pausedProp,
      defaultPaused = false,
      onPausedChange,
      pauseButton = true,
      pauseLabel,
      playLabel,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) => {
    const [paused, setPaused] = useControllableState({
      value: pausedProp,
      defaultValue: defaultPaused,
      onChange: onPausedChange,
    });
    const [viewRef, inView] = useInView<HTMLDivElement>();
    const rootRef = useMergedRefs(ref, viewRef);
    const always = animate === 'always';

    return (
      <div
        ref={rootRef}
        className={cn(styles.root, inline && styles.inline, className)}
        data-animate={animate}
        data-running={(always && inView && !paused) || undefined}
        style={
          {
            '--nixa-gradient-border-radius': `var(--nixa-radius-${radius})`,
            '--nixa-gradient-border-width': `${thickness}px`,
            '--nixa-gradient-border-duration': `${duration}s`,
            ...style,
          } as CSSProperties
        }
        {...rest}
      >
        {glow && <span className={styles.glow} aria-hidden="true" />}
        <span className={styles.border} aria-hidden="true" />
        {children}
        {always && pauseButton && (
          <div className={styles.control}>
            <PauseButton
              paused={paused}
              onPausedChange={setPaused}
              pauseLabel={pauseLabel}
              playLabel={playLabel}
            />
          </div>
        )}
      </div>
    );
  },
);

GradientBorder.displayName = 'GradientBorder';
