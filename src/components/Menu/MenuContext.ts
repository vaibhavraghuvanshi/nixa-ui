import { createContext } from 'react';

/** Lets a surrounding Dropdown react when an item is chosen. */
export const MenuContext = createContext<{ onSelect: () => void } | null>(null);
