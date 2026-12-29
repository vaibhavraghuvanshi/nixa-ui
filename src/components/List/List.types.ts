import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

export type ListVariant = 'divided' | 'plain' | 'bordered';

export type ListProps = HTMLAttributes<HTMLUListElement | HTMLOListElement> & {
  /** Number the items. */
  ordered?: boolean;
  /** Lines between rows, nothing, or rows inside an outlined card. */
  variant?: ListVariant;
  className?: string;
  children?: ReactNode;
};

export type ListItemProps = Omit<LiHTMLAttributes<HTMLLIElement>, 'title' | 'onClick'> & {
  /** Main line of text. */
  title: ReactNode;
  /** Second line of text. */
  description?: ReactNode;
  /** Before the text: an icon or avatar. */
  left?: ReactNode;
  /** After the text: a value, badge or chevron. */
  right?: ReactNode;
  /** Makes the row a button. */
  onClick?: () => void;
  /** Makes the row a link. */
  href?: string;
  /** Prevents the item from being used. */
  disabled?: boolean;
  /** Marks the current row (`aria-current`). */
  selected?: boolean;
  /** Extra content under the row, outside its click target. */
  children?: ReactNode;
  className?: string;
};
