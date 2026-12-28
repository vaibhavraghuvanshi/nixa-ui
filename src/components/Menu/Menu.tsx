import {
  forwardRef,
  useContext,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type Ref,
} from 'react';
import { CheckIcon } from '../../internal/icons';
import { moveFocus, typeahead } from '../../internal/rovingFocus';
import { safeHref } from '../../internal/url';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import type { MenuItemProps, MenuLabelProps, MenuProps, MenuSeparatorProps } from './Menu.types';
import { MenuContext } from './MenuContext';
import styles from './Menu.module.css';

const ITEMS = '[role^="menuitem"]:not([aria-disabled="true"]):not(:disabled)';

export const Menu = forwardRef<HTMLUListElement, MenuProps>(
  ({ children, className, role = 'menu', onKeyDown, ...rest }, ref) => (
    <ul
      ref={ref}
      role={role}
      tabIndex={0}
      className={cn(styles.menu, className)}
      onKeyDown={composeHandlers(onKeyDown, (event) => {
        if (moveFocus(event, event.currentTarget, { selector: ITEMS })) return;
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          typeahead(event, event.currentTarget, ITEMS);
        }
      })}
      {...rest}
    >
      {children}
    </ul>
  ),
);

Menu.displayName = 'Menu';

export const MenuItem = forwardRef<HTMLElement, MenuItemProps>(
  (
    {
      onClick,
      disabled = false,
      selected,
      destructive = false,
      icon,
      shortcut,
      href: hrefProp,
      children,
      className,
      ...rest
    },
    ref,
  ) => {
    const href = safeHref(hrefProp);
    const menu = useContext(MenuContext);
    const checkable = selected !== undefined && !href;

    const shared = {
      role: checkable ? 'menuitemcheckbox' : 'menuitem',
      'aria-checked': checkable ? selected : undefined,
      'aria-disabled': disabled || undefined,
      tabIndex: -1,
      className: cn(
        styles.item,
        selected && styles.itemSelected,
        destructive && styles.itemDestructive,
        disabled && styles.itemDisabled,
        className,
      ),
      onClick: () => {
        onClick?.();
        menu?.onSelect();
      },
    };

    const content = (
      <>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <span className={styles.label}>{children}</span>
        {shortcut && (
          <kbd className={styles.shortcut} aria-hidden="true">
            {shortcut}
          </kbd>
        )}
        {selected && <CheckIcon className={styles.check} />}
      </>
    );

    return (
      <li role="none">
        {href && !disabled ? (
          <a
            ref={ref as Ref<HTMLAnchorElement>}
            href={href}
            {...shared}
            {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {content}
          </a>
        ) : (
          <button
            ref={ref as Ref<HTMLButtonElement>}
            type="button"
            disabled={disabled}
            {...shared}
            {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
          >
            {content}
          </button>
        )}
      </li>
    );
  },
);

MenuItem.displayName = 'MenuItem';

/** Non-interactive heading for a group of items. */
export const MenuLabel = forwardRef<HTMLLIElement, MenuLabelProps>(
  ({ className, children, ...rest }, ref) => (
    <li ref={ref} role="presentation" className={cn(styles.groupLabel, className)} {...rest}>
      {children}
    </li>
  ),
);

MenuLabel.displayName = 'MenuLabel';

export const MenuSeparator = forwardRef<HTMLLIElement, MenuSeparatorProps>(
  ({ className, role = 'separator', ...rest }, ref) => (
    <li
      ref={ref}
      role={role}
      className={cn(styles.separator, className)}
      aria-orientation="horizontal"
      {...rest}
    />
  ),
);

MenuSeparator.displayName = 'MenuSeparator';

export type { MenuProps, MenuItemProps, MenuLabelProps, MenuSeparatorProps } from './Menu.types';
