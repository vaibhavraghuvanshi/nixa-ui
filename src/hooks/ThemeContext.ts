import { createContext } from 'react';
import type { UseThemeReturn } from './useTheme';

export const ThemeContext = createContext<UseThemeReturn | null>(null);
