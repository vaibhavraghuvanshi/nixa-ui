'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from '../../src';
import { THEME_STORAGE_KEY } from '../lib/site';

export function Providers({ children }: { children: ReactNode }) {
  return <ThemeProvider storageKey={THEME_STORAGE_KEY}>{children}</ThemeProvider>;
}
