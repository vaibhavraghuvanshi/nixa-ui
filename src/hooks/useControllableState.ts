import { useCallback, useState } from 'react';
import { useEvent } from '../internal/useEvent';

export interface UseControllableStateOptions<T> {
  /** Controlled value. When defined, the parent owns the state. */
  value?: T;
  /** Initial value when uncontrolled. */
  defaultValue: T;
  /** Called with the next value whenever a change is requested. */
  onChange?: (value: T) => void;
}

/**
 * One state variable that works both controlled and uncontrolled, the way
 * native inputs do.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T) => void] {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const emit = useEvent(onChange);

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      emit(next);
    },
    [isControlled, emit],
  );

  return [isControlled ? value : internal, setValue];
}
