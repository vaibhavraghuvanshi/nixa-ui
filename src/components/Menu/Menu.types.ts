import type { HTMLAttributes, ReactNode } from 'react';

export interface MenuProps extends HTMLAttributes<HTMLUListElement> {
  children?: ReactNode;
}

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
  /** Called when the item is chosen by mouse or keyboard. */
  onClick?: () => void;
  /** Disable the menu item. */
  disabled?: boolean;
  /** Turns the item into a checkable option and sets its state. */
  selected?: boolean;
  /** Style as a destructive action. */
  destructive?: boolean;
  /** Icon before the label. */
  icon?: ReactNode;
  /** Shortcut hint, shown after the label. Bind the key yourself with `useHotkey`. */
  shortcut?: ReactNode;
  /** Render as a link when href is provided. */
  href?: string;
  children?: ReactNode;
}

export type MenuLabelProps = HTMLAttributes<HTMLLIElement>;

export type MenuSeparatorProps = HTMLAttributes<HTMLLIElement>;
