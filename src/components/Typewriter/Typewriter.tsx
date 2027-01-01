import { forwardRef, useEffect, useMemo, useState, type HTMLAttributes } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { graphemes } from '../../internal/graphemes';
import { PauseButton, type PauseLabels } from '../../internal/PauseButton';
import { useEvent } from '../../internal/useEvent';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './Typewriter.module.css';

export interface TypewriterProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'>, PauseLabels {
  /** The text to type. With several, each is deleted before the next. */
  text: string | string[];
  /** Milliseconds per character when typing. */
  speed?: number;
  /** Milliseconds per character when deleting. */
  deleteSpeed?: number;
  /** Milliseconds a finished text stays before it is deleted. */
  hold?: number;
  /** Milliseconds before typing starts. */
  delay?: number;
  /** Start again after the last text. */
  loop?: boolean;
  /** Show the blinking line after the text. */
  caret?: boolean;
  /** Controlled paused state. */
  paused?: boolean;
  /** Start paused. */
  defaultPaused?: boolean;
  /** Called when someone pauses or plays. */
  onPausedChange?: (paused: boolean) => void;
  /** Show a pause button when the typing goes on for long. Leave it out only if you offer your own. */
  pauseButton?: boolean;
  /** Called when the last text is typed. Never called with `loop`. */
  onComplete?: () => void;
}

/** Text that appears as if it is being typed. Put it inside a `Heading` or `Text`. */
export const Typewriter = forwardRef<HTMLSpanElement, TypewriterProps>(
  (
    {
      text,
      speed = 45,
      deleteSpeed = 25,
      hold = 1800,
      delay = 0,
      loop = false,
      caret = true,
      paused: pausedProp,
      defaultPaused = false,
      onPausedChange,
      pauseButton = true,
      pauseLabel,
      playLabel,
      onComplete,
      className,
      ...rest
    },
    ref,
  ) => {
    const texts = Array.isArray(text) ? text : [text];
    const [step, setStep] = useState({ index: 0, count: 0, deleting: false });
    const [paused, setPaused] = useControllableState({
      value: pausedProp,
      defaultValue: defaultPaused,
      onChange: onPausedChange,
    });
    const reducedMotion = useReducedMotion();
    const [viewRef, inView] = useInView<HTMLSpanElement>();
    const rootRef = useMergedRefs(ref, viewRef);
    const complete = useEvent(onComplete);

    const total = texts.length;
    const index = total ? step.index % total : 0;
    const current = texts[index] ?? '';
    const characters = useMemo(() => graphemes(current), [current]);
    const { count, deleting } = step;

    const typed = count >= characters.length;
    const finished = reducedMotion || (typed && !deleting && !loop && index === total - 1);
    const running = inView && !paused && !finished && total > 0;

    useEffect(() => {
      if (!running) return;
      let wait = deleting ? deleteSpeed : speed;
      let next = { index, count: deleting ? count - 1 : count + 1, deleting };
      if (deleting && count <= 0) {
        next = { index: (index + 1) % total, count: 0, deleting: false };
      } else if (!deleting && typed) {
        wait = hold;
        next = { index, count: characters.length, deleting: true };
      } else if (!deleting && index === 0 && count === 0) {
        wait += delay;
      }
      const timer = setTimeout(() => setStep(next), wait);
      return () => clearTimeout(timer);
    }, [
      running,
      deleting,
      count,
      index,
      total,
      typed,
      characters,
      speed,
      deleteSpeed,
      hold,
      delay,
    ]);

    useEffect(() => {
      if (finished) complete();
    }, [finished, complete]);

    const isLong = loop || total > 1 || characters.length * speed > 5000;

    return (
      <span ref={rootRef} className={cn(styles.root, className)} {...rest}>
        <VisuallyHidden>{texts.join(', ')}</VisuallyHidden>
        <span aria-hidden="true">
          {characters.slice(0, count).join('')}
          {caret && <span className={styles.caret} data-still={paused || finished || undefined} />}
          {/* Holds the space, so the page doesn't jump while typing */}
          <span className={styles.rest}>{characters.slice(count).join('')}</span>
        </span>
        {pauseButton && isLong && !finished && (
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

Typewriter.displayName = 'Typewriter';
