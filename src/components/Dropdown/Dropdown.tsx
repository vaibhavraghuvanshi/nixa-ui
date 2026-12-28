import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
} from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { BodyPortal } from '../../internal/BodyPortal';
import floating from '../../internal/floating.module.css';
import { moveFocus, typeahead } from '../../internal/rovingFocus';
import { useOverlay } from '../../internal/useOverlay';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { MenuContext } from '../Menu/MenuContext';
import type { DropdownProps } from './Dropdown.types';
import styles from './Dropdown.module.css';

const ITEMS = '[role^="menuitem"]:not([aria-disabled="true"]):not(:disabled)';

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      trigger,
      open: openProp,
      onOpenChange,
      placement = 'bottom-start',
      closeOnSelect = true,
      menuLabel,
      menuClassName,
      children,
      className,
      ...rest
    },
    ref,
  ) => {
    const [open, setOpen] = useControllableState({
      value: openProp,
      defaultValue: false,
      onChange: onOpenChange,
    });
    const menuId = useId();
    const triggerRef = useRef<HTMLDivElement>(null);
    const presence = usePresence<HTMLUListElement>(open);
    const focusOnOpen = useRef<'first' | 'last'>('first');

    usePosition({
      open: presence.present,
      anchorRef: triggerRef,
      floatingRef: presence.ref,
      placement,
    });
    useOverlay({
      open,
      contentRef: presence.ref,
      triggerRef,
      onEscape: (event) => {
        event.preventDefault();
        setOpen(false);
      },
      onOutside: () => setOpen(false),
    });

    const menuRef = presence.ref;
    useEffect(() => {
      if (!open) return;
      const items = menuRef.current?.querySelectorAll<HTMLElement>(ITEMS) ?? [];
      const target = focusOnOpen.current === 'last' ? items[items.length - 1] : items[0];
      (target ?? menuRef.current)?.focus({ preventScroll: true });
      focusOnOpen.current = 'first';
    }, [open, menuRef]);

    const toggle = () => setOpen(!open);

    const handleTriggerClick = (event: MouseEvent) => {
      event.stopPropagation();
      toggle();
    };

    const handleTriggerKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      focusOnOpen.current = event.key === 'ArrowUp' ? 'last' : 'first';
      setOpen(true);
    };

    const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
      if (event.key === 'Tab') {
        // A menu is one tab stop: leaving it closes it and resumes from the trigger
        setOpen(false);
        return;
      }
      if (moveFocus(event, event.currentTarget, { selector: ITEMS })) return;
      if (!event.ctrlKey && !event.metaKey && !event.altKey) {
        typeahead(event, event.currentTarget, ITEMS);
      }
    };

    const menuContext = useMemo(
      () => ({
        onSelect: () => {
          if (closeOnSelect) setOpen(false);
        },
      }),
      [closeOnSelect, setOpen],
    );

    const content = typeof trigger === 'function' ? trigger({ open, toggle }) : trigger;
    const triggerAria = {
      'aria-haspopup': 'menu' as const,
      'aria-expanded': open,
      'aria-controls': open ? menuId : undefined,
    };

    return (
      <div ref={ref} className={cn(styles.dropdown, className)} {...rest}>
        <div
          ref={triggerRef}
          className={styles.trigger}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
        >
          {isValidElement(content)
            ? cloneElement(content as ReactElement<Record<string, unknown>>, triggerAria)
            : content}
        </div>
        {presence.present && (
          <BodyPortal>
            <MenuContext.Provider value={menuContext}>
              <ul
                ref={presence.ref}
                id={menuId}
                role="menu"
                tabIndex={-1}
                aria-label={menuLabel}
                className={cn(floating.surface, styles.menu, menuClassName)}
                data-state={presence.state}
                onKeyDown={handleMenuKeyDown}
              >
                {children}
              </ul>
            </MenuContext.Provider>
          </BodyPortal>
        )}
      </div>
    );
  },
);

Dropdown.displayName = 'Dropdown';

export type { DropdownProps, DropdownTriggerRenderProps } from './Dropdown.types';
