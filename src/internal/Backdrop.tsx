import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { useControllableState } from '../hooks/useControllableState';
import { useInView } from '../hooks/useInView';
import { cn } from '../utils/cn';
import { useMergedRefs } from '../utils/compose';
import { PauseButton, type PauseLabels } from './PauseButton';
import styles from './Backdrop.module.css';

export interface PausableProps extends PauseLabels {
  /** Controlled paused state. */
  paused?: boolean;
  /** Start paused. */
  defaultPaused?: boolean;
  /** Called when someone pauses or plays. */
  onPausedChange?: (paused: boolean) => void;
  /** Show a pause button in the corner. Leave it out only if you offer your own. */
  pauseButton?: boolean;
}

export interface MovingBackgroundProps extends HTMLAttributes<HTMLDivElement>, PausableProps {
  /** What goes in front. */
  children?: ReactNode;
}

interface BackdropProps extends MovingBackgroundProps {
  /** The decoration behind the children. */
  layer: ReactNode;
}

/** Decoration behind content. It rests while paused or off screen. */
export const Backdrop = forwardRef<HTMLDivElement, BackdropProps>(
  (
    {
      layer,
      paused: pausedProp,
      defaultPaused = false,
      onPausedChange,
      pauseButton = true,
      pauseLabel,
      playLabel,
      className,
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

    return (
      <div
        ref={rootRef}
        className={cn(styles.root, className)}
        data-running={(inView && !paused) || undefined}
        {...rest}
      >
        <div className={styles.layer} aria-hidden="true">
          {layer}
        </div>
        {children}
        {pauseButton && (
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

Backdrop.displayName = 'Backdrop';
