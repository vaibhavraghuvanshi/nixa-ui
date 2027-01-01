import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { useInView } from '../../hooks/useInView';
import { graphemes } from '../../internal/graphemes';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { VisuallyHidden } from '../VisuallyHidden';
import styles from './TextReveal.module.css';

export interface TextRevealProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The text to reveal. */
  text: string;
  /** What appears at a time. Use `character` for languages without spaces. */
  by?: 'word' | 'character';
  /** When to start. `load` needs no JavaScript, so use it for the headline at the top of a page. */
  trigger?: 'view' | 'load';
  /** Milliseconds between one part and the next. */
  stagger?: number;
  /** Milliseconds before the first part. */
  delay?: number;
}

/** Text that fades in piece by piece. Put it inside a `Heading` or `Text`. */
export const TextReveal = forwardRef<HTMLSpanElement, TextRevealProps>(
  (
    {
      text,
      by = 'word',
      trigger = 'view',
      stagger = by === 'word' ? 70 : 25,
      delay = 0,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    const [viewRef, inView] = useInView<HTMLSpanElement>({ once: true, threshold: 0.1 });
    const rootRef = useMergedRefs(ref, viewRef);
    const byWord = by === 'word';

    let order = 0;
    const part = (content: string, key: number) => (
      <span key={key} className={styles.part} style={{ '--i': order++ } as CSSProperties}>
        {content}
      </span>
    );
    // Spaces stay plain text, so lines still wrap between words
    const words = text.split(/(\s+)/).map((word, index) => {
      if (!word.trim()) return word;
      if (byWord) return part(word, index);
      return (
        <span key={index} className={styles.word}>
          {graphemes(word).map(part)}
        </span>
      );
    });

    return (
      <span
        ref={rootRef}
        className={cn(styles.root, className)}
        data-shown={trigger === 'load' || inView || undefined}
        style={
          {
            '--nixa-reveal-stagger': `${stagger}ms`,
            '--nixa-reveal-delay': `${delay}ms`,
            ...style,
          } as CSSProperties
        }
        {...rest}
      >
        {byWord ? (
          words
        ) : (
          <>
            {/* Screen readers would spell out separate letters */}
            <VisuallyHidden>{text}</VisuallyHidden>
            <span aria-hidden="true">{words}</span>
          </>
        )}
      </span>
    );
  },
);

TextReveal.displayName = 'TextReveal';
