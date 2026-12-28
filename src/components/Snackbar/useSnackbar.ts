import { useContext } from 'react';
import { SnackbarContext } from './SnackbarProvider';
import type { SnackbarContextValue } from './Snackbar.types';

export function useSnackbar(): SnackbarContextValue {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider');
  }
  return context;
}
