import type { ReactNode } from 'react';

export interface CommandItem {
  id: string;
  label: string;
  /** Second line under the label. */
  description?: ReactNode;
  icon?: ReactNode;
  /** Keys to show at the end of the row, such as `['G', 'H']`. */
  shortcut?: string[];
  /** Heading this item is listed under. */
  group?: string;
  /** Extra words to match when searching. */
  keywords?: string[];
  disabled?: boolean;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  items: CommandItem[];
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shortcut that toggles the palette. `null` for none. */
  hotkey?: string | null;
  placeholder?: string;
  /** Accessible name of the dialog. */
  label?: string;
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
  /** Row at the bottom, such as key hints. */
  footer?: ReactNode;
  className?: string;
}
