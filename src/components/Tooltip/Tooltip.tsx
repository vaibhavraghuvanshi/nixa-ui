import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { BodyPortal } from '../../internal/BodyPortal';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { composeHandlers, joinIds, useMergedRefs } from '../../utils/compose';
import type { TooltipProps, TooltipTriggerProps } from './Tooltip.types';
import styles from './Tooltip.module.css';

/** When a tooltip last closed: neighbours in a toolbar then open without delay. */
let lastClosedAt = 0;
const WARM_FOR = 300;

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(
  (
    { content, children, placement = 'top', delayMs = 200, disabled = false, className, id },
    ref,
  ) => {
    const generatedId = useId();
    const tooltipId = id ?? generatedId;
    const [open, setOpen] = useState(false);
    const visible = open && !disabled;
    const wrapperRef = useRef<HTMLSpanElement>(null);
    const mergedRef = useMergedRefs(ref, wrapperRef);
    const presence = usePresence<HTMLDivElement>(visible);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    usePosition({
      open: presence.present,
      anchorRef: wrapperRef,
      floatingRef: presence.ref,
      placement,
    });

    const show = () => {
      clearTimeout(timer.current);
      const delay = Date.now() - lastClosedAt < WARM_FOR ? 0 : delayMs;
      timer.current = setTimeout(() => setOpen(true), delay);
    };
    // The grace period lets the pointer travel onto the tooltip to read or select it
    const hide = (grace = 0) => {
      clearTimeout(timer.current);
      const close = () => {
        setOpen((current) => {
          if (current) lastClosedAt = Date.now();
          return false;
        });
      };
      if (grace) timer.current = setTimeout(close, grace);
      else close();
    };

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
      if (!visible) return;
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setOpen(false);
      };
      document.addEventListener('keydown', onKeyDown);
      return () => document.removeEventListener('keydown', onKeyDown);
    }, [visible]);

    if (!isValidElement(children)) {
      throw new Error('Tooltip requires a single valid React element as children');
    }

    const theirs = children.props;
    const trigger = cloneElement(children, {
      'aria-describedby': joinIds(theirs['aria-describedby'], visible && tooltipId),
      onFocus: composeHandlers(theirs.onFocus, show),
      onBlur: composeHandlers(theirs.onBlur, () => hide()),
    } satisfies TooltipTriggerProps);

    return (
      <span
        ref={mergedRef}
        className={cn(styles.wrapper, className)}
        // On the wrapper so disabled buttons, which swallow mouse events, still explain themselves
        onMouseEnter={show}
        onMouseLeave={() => hide(visible ? 100 : 0)}
        onClick={() => hide()}
      >
        {trigger}
        {presence.present && (
          <BodyPortal>
            <div
              ref={presence.ref}
              id={tooltipId}
              role="tooltip"
              className={styles.tooltip}
              data-state={presence.state}
            >
              {content}
            </div>
          </BodyPortal>
        )}
      </span>
    );
  },
);

Tooltip.displayName = 'Tooltip';

export type { TooltipProps, TooltipPlacement } from './Tooltip.types';
