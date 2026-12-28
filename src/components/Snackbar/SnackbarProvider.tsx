import { createContext, useCallback, useMemo, useState } from 'react';
import { Snackbar } from './Snackbar';
import type {
  SnackbarContextValue,
  SnackbarOptions,
  SnackbarProviderProps,
} from './Snackbar.types';

export const SnackbarContext = createContext<SnackbarContextValue | null>(null);

export function SnackbarProvider({ children }: SnackbarProviderProps) {
  const [state, setState] = useState<SnackbarOptions | null>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  const show = useCallback((options: SnackbarOptions) => {
    setState(options);
    setOpen(true);
  }, []);

  const value = useMemo(
    () => ({
      show,
      close,
    }),
    [show, close],
  );

  return (
    <SnackbarContext.Provider value={value}>
      {children}
      {state && (
        <Snackbar
          open={open}
          onClose={close}
          message={state.message}
          action={state.action}
          variant={state.variant}
          duration={state.duration}
        />
      )}
    </SnackbarContext.Provider>
  );
}
