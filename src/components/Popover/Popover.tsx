import { cloneElement, forwardRef, isValidElement, useId, useRef, type ReactElement } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { BodyPortal } from '../../internal/BodyPortal';
import floating from '../../internal/floating.module.css';
import { useOverlay } from '../../internal/useOverlay';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import type { PopoverProps } from './Popover.types';
import styles from './Popover.module.css';

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  (
    {
      trigger,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      placement = 'bottom',
      title,
      initialFocusRef,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const [open, setOpen] = useControllableState({
      value: openProp,
      defaultValue: defaultOpen,
      onChange: onOpenChange,
    });
    const contentId = useId();
    const anchorRef = useRef<HTMLSpanElement>(null);
    const presence = usePresence<HTMLDivElement>(open);
    const mergedRef = useMergedRefs(ref, presence.ref);
    const close = () => setOpen(false);

    usePosition({
      open: presence.present,
      anchorRef,
      floatingRef: presence.ref,
      placement,
      offset: 8,
    });
    useOverlay({
      open,
      contentRef: presence.ref,
      triggerRef: anchorRef,
      initialFocus: initialFocusRef ?? true,
      onEscape: (event) => {
        event.preventDefault();
        close();
      },
      onOutside: close,
    });

    return (
      <>
        <span ref={anchorRef} className={styles.anchor} onClick={() => setOpen(!open)}>
          {isValidElement(trigger)
            ? cloneElement(trigger as ReactElement<Record<string, unknown>>, {
                'aria-haspopup': 'dialog',
                'aria-expanded': open,
                'aria-controls': open ? contentId : undefined,
              })
            : trigger}
        </span>
        {presence.present && (
          <BodyPortal>
            <div
              ref={mergedRef}
              id={contentId}
              role="dialog"
              tabIndex={-1}
              aria-labelledby={title ? `${contentId}-title` : undefined}
              className={cn(floating.surface, styles.popover, className)}
              data-state={presence.state}
              {...rest}
            >
              {title && (
                <h3 id={`${contentId}-title`} className={styles.title}>
                  {title}
                </h3>
              )}
              {typeof children === 'function' ? children({ close }) : children}
            </div>
          </BodyPortal>
        )}
      </>
    );
  },
);

Popover.displayName = 'Popover';

export type { PopoverProps } from './Popover.types';
