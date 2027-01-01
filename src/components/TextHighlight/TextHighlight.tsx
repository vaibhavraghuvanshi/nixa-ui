import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import styles from './TextHighlight.module.css';

export interface TextHighlightProps extends HTMLAttributes<HTMLElement> {
  /** A filled marker or a line below the text. */
  variant?: 'marker' | 'underline';
  /** Colour of the highlight. */
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** Milliseconds before it is drawn, once on screen. */
  delay?: number;
}

/** Draws a highlight behind a few words when they come into view. */
export const TextHighlight = forwardRef<HTMLElement, TextHighlightProps>(
  ({ variant = 'marker', color = 'primary', delay = 0, className, style, ...rest }, ref) => {
    const [viewRef, inView] = useInView({ once: true, threshold: 0.5 });
    const rootRef = useMergedRefs(ref, viewRef);
    return (
      <mark
        ref={rootRef}
        className={cn(styles.root, styles[variant], styles[color], className)}
        data-shown={inView || undefined}
        style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style } as CSSProperties}
        {...rest}
      />
    );
  },
);

TextHighlight.displayName = 'TextHighlight';
