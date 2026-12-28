import { forwardRef, useEffect, useState } from 'react';
import { ArrowUpIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import type { ScrollToTopProps } from './ScrollToTop.types';
import styles from './ScrollToTop.module.css';

export const ScrollToTop = forwardRef<HTMLButtonElement, ScrollToTopProps>(
  (
    { threshold = 300, className, 'aria-label': ariaLabel = 'Scroll to top', onClick, ...rest },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const onScroll = () => {
        setVisible(window.scrollY > threshold);
      };

      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        window.removeEventListener('scroll', onScroll);
      };
    }, [threshold]);

    const scrollToTop = () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn(styles.button, visible && styles.visible, className)}
        aria-label={ariaLabel}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        onClick={composeHandlers(onClick, scrollToTop)}
        {...rest}
      >
        <ArrowUpIcon size={20} />
      </button>
    );
  },
);

ScrollToTop.displayName = 'ScrollToTop';

export type { ScrollToTopProps } from './ScrollToTop.types';
