import { forwardRef, useId, useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cn } from '../../utils/cn';
import type { OTPInputProps } from './OTPInput.types';
import styles from './OTPInput.module.css';

export const OTPInput = forwardRef<HTMLDivElement, OTPInputProps>(
  (
    {
      length = 6,
      value,
      defaultValue = '',
      onChange,
      onComplete,
      type = 'numeric',
      invalid = false,
      mask = false,
      groupSize,
      name,
      disabled = false,
      id,
      className,
      ...rest
    },
    ref,
  ) => {
    const inputs = useRef<(HTMLInputElement | null)[]>([]);
    const generatedId = useId();
    const [code, setCode] = useControllableState({ value, defaultValue, onChange });

    const clean = (text: string) =>
      text.replace(type === 'numeric' ? /\D/g : /[^a-z0-9]/gi, '').slice(0, length);

    // Focus moves before React re-renders, so the guard below needs the latest code
    const latest = useRef(code);
    latest.current = code;

    const commit = (next: string) => {
      latest.current = next;
      setCode(next);
      if (next.length === length) onComplete?.(next);
    };

    const focusAt = (index: number) =>
      inputs.current[Math.max(0, Math.min(index, length - 1))]?.focus();

    const handleChange = (index: number, raw: string) => {
      const previous = code[index] ?? '';
      const typed = clean(raw);
      // Nothing usable was typed, so keep what is there
      if (raw && !typed) return;
      // SMS autofill drops the whole code into one box
      if (typed.length > 2) {
        commit(typed);
        focusAt(typed.length);
        return;
      }
      // Typing over a filled box yields both characters; keep the new one
      const char = typed.length === 2 && typed[0] === previous ? typed[1] : typed.slice(-1);
      commit(code.slice(0, index) + char + code.slice(index + 1));
      if (char) focusAt(index + 1);
    };

    const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
      const go = (target: number) => {
        event.preventDefault();
        focusAt(target);
      };
      if (event.key === 'Backspace' && !code[index] && index > 0) focusAt(index - 1);
      else if (event.key === 'ArrowLeft') go(index - 1);
      else if (event.key === 'ArrowRight') go(index + 1);
      else if (event.key === 'Home') go(0);
      else if (event.key === 'End') go(code.length);
    };

    const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
      event.preventDefault();
      const pasted = clean(event.clipboardData.getData('text'));
      if (!pasted) return;
      commit(pasted);
      focusAt(pasted.length);
    };

    return (
      <div
        ref={ref}
        id={id ?? generatedId}
        role="group"
        aria-label="One-time password"
        className={cn(styles.wrapper, className)}
        {...rest}
      >
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(node) => {
              inputs.current[index] = node;
            }}
            type={mask ? 'password' : 'text'}
            inputMode={type === 'numeric' ? 'numeric' : 'text'}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            autoCapitalize="none"
            value={code[index] ?? ''}
            disabled={disabled}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={invalid || undefined}
            className={cn(
              styles.input,
              Boolean(groupSize && index > 0 && index % groupSize === 0) && styles.groupStart,
            )}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            onFocus={(event) => {
              // Boxes fill left to right, so there are never gaps in the code
              if (index > latest.current.length) focusAt(latest.current.length);
              else event.target.select();
            }}
          />
        ))}
        {name && <input type="hidden" name={name} value={code} />}
      </div>
    );
  },
);

OTPInput.displayName = 'OTPInput';

export type { OTPInputProps } from './OTPInput.types';
