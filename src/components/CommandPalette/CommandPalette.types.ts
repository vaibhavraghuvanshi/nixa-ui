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
  /** Everything that can be found. */
  items: CommandItem[];
  /** Controlled open state. */
  open?: boolean;
  /** Called when the palette opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Shortcut that toggles the palette. `null` for none. */
  hotkey?: string | null;
  /** Placeholder in the search field. */
  placeholder?: string;
  /** Accessible name of the dialog. */
  label?: string;
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
  /** Row at the bottom, such as key hints. */
  footer?: ReactNode;
  /** Extra classes for the outermost element. */
  className?: string;
}
