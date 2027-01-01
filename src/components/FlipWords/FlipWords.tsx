import { forwardRef, useEffect, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PauseButton, type PauseLabels } from '../../internal/PauseButton';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './FlipWords.module.css';

export interface FlipWordsProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'>, PauseLabels {
  /** The words or short phrases to go through. The first is in the server's HTML. */
  words: string[];
  /** Milliseconds each word stays. */
  interval?: number;
  /** Controlled paused state. */
  paused?: boolean;
  /** Start paused. */
  defaultPaused?: boolean;
  /** Called when someone pauses or plays. */
  onPausedChange?: (paused: boolean) => void;
  /** Show a pause button after the words. Leave it out only if you offer your own. */
  pauseButton?: boolean;
}

/** One place in a sentence that goes through several words. */
export const FlipWords = forwardRef<HTMLSpanElement, FlipWordsProps>(
  (
    {
      words,
      interval = 2500,
      paused: pausedProp,
      defaultPaused = false,
      onPausedChange,
      pauseButton = true,
      pauseLabel,
      playLabel,
      className,
      ...rest
    },
    ref,
  ) => {
    const [step, setStep] = useState(0);
    const [paused, setPaused] = useControllableState({
      value: pausedProp,
      defaultValue: defaultPaused,
      onChange: onPausedChange,
    });
    const reducedMotion = useReducedMotion();
    const [viewRef, inView] = useInView<HTMLSpanElement>();
    const rootRef = useMergedRefs(ref, viewRef);

    const flips = words.length > 1;
    const running = flips && inView && !paused && !reducedMotion;

    useEffect(() => {
      if (!running) return;
      const timer = setInterval(() => setStep((current) => current + 1), interval);
      return () => clearInterval(timer);
    }, [running, interval]);

    const current = flips ? step % words.length : 0;
    const previous = flips && step > 0 ? (step - 1) % words.length : -1;
    const stateOf = (index: number) => {
      if (index === current) return step > 0 ? 'in' : 'first';
      return index === previous ? 'out' : undefined;
    };

    return (
      <span ref={rootRef} className={cn(styles.root, className)} {...rest}>
        <VisuallyHidden>{words.join(', ')}</VisuallyHidden>
        {/* Every word takes the same place, so the longest one sets the width */}
        <span className={styles.words} aria-hidden="true">
          {words.map((word, index) => (
            <span key={index} className={styles.word} data-state={stateOf(index)}>
              {word.split(/(\s+)/).map((piece, position) => (
                <span
                  key={position}
                  className={styles.piece}
                  style={{ '--i': position / 2 } as CSSProperties}
                >
                  {piece}
                </span>
              ))}
            </span>
          ))}
        </span>
        {pauseButton && flips && (
          <PauseButton
            paused={paused}
            onPausedChange={setPaused}
            pauseLabel={pauseLabel}
            playLabel={playLabel}
          />
        )}
      </span>
    );
  },
);

FlipWords.displayName = 'FlipWords';
