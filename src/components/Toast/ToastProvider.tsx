import { createContext, useCallback, useMemo, useState } from 'react';
import type {
  ToastContextValue,
  ToastData,
  ToastOptions,
  ToastPromiseMessages,
  ToastProviderProps,
} from './Toast.types';
import { ToastViewport } from './ToastViewport';

export const ToastContext = createContext<ToastContextValue | null>(null);

let toastCounter = 0;

function createToastId(): string {
  toastCounter += 1;
  return `toast-${toastCounter}`;
}

const toOptions = (message: ToastOptions | string): ToastOptions =>
  typeof message === 'string' ? { title: message } : message;

export function ToastProvider({
  children,
  position = 'bottom-right',
  duration = 4000,
  max = 4,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const toast = useCallback(
    (options: ToastOptions) => {
      const id = createToastId();
      setToasts((current) => {
        const next = [...current, { id, open: true, ...options }];
        const visible = next.filter((item) => item.open);
        const overflow = new Set(
          visible.slice(0, Math.max(0, visible.length - max)).map((item) => item.id),
        );
        return next.map((item) => (overflow.has(item.id) ? { ...item, open: false } : item));
      });
      return id;
    },
    [max],
  );

  const update = useCallback((id: string, options: ToastOptions) => {
    setToasts((current) =>
      current.map((item) => (item.id === id ? { ...item, ...options } : item)),
    );
  }, []);

  const dismiss = useCallback((id?: string) => {
    setToasts((current) =>
      current.map((item) => (id === undefined || item.id === id ? { ...item, open: false } : item)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const promise = useCallback(
    <T,>(work: Promise<T>, messages: ToastPromiseMessages<T>) => {
      const id = toast({ ...toOptions(messages.loading), variant: 'loading', duration: 0 });
      const settle = (variant: 'success' | 'danger', message: ToastOptions | string) =>
        update(id, { description: undefined, duration, variant, ...toOptions(message) });
      work.then(
        (value) =>
          settle(
            'success',
            typeof messages.success === 'function' ? messages.success(value) : messages.success,
          ),
        (reason) =>
          settle(
            'danger',
            typeof messages.error === 'function' ? messages.error(reason) : messages.error,
          ),
      );
      return work;
    },
    [toast, update, duration],
  );

  const value = useMemo(
    () => ({ toast, update, dismiss, promise }),
    [toast, update, dismiss, promise],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport
        toasts={toasts}
        position={position}
        duration={duration}
        onDismiss={dismiss}
        onRemove={remove}
      />
    </ToastContext.Provider>
  );
}
