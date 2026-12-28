import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../src/tokens/tokens.css';
import './global.css';
import { ThemeProvider, ToastProvider } from '../src';
import { THEME_STORAGE_KEY } from '../.storybook/themeSync';
import { Landing } from './Landing';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider storageKey={THEME_STORAGE_KEY}>
      <ToastProvider>
        <Landing />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);
