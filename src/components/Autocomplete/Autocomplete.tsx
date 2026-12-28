import { forwardRef, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { BodyPortal } from '../../internal/BodyPortal';
import { EMPTY } from '../../internal/empty';
import { FieldControl, FieldFrame, fieldStyles, useFieldIds } from '../../internal/Field';
import floating from '../../internal/floating.module.css';
import { useOverlay } from '../../internal/useOverlay';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { composeHandlers, useMergedRefs } from '../../utils/compose';
import { Spinner } from '../Spinner';
import type { AutocompleteProps } from './Autocomplete.types';
import { normalizeOption } from './Autocomplete.types';

export const Autocomplete = forwardRef<HTMLInputElement, AutocompleteProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      startAdornment,
      className,
      id,
      disabled,
      required,
      options,
      value,
      defaultValue = '',
      onChange,
      onSelect,
      filter,
      loading = false,
      emptyMessage = 'No results',
      onFocus,
      onKeyDown,
      onClick,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const [textValue, setText] = useControllableState({ value, defaultValue, onChange });
    const text = textValue ?? '';
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    // Browse the whole list until the user types; a finished choice isn't a query
    const [typing, setTyping] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(ref, inputRef);
    const fieldRef = useRef<HTMLDivElement>(null);

    const normalized = useMemo(() => (options ?? EMPTY).map(normalizeOption), [options]);
    const filtered = useMemo(() => {
      const query = text.trim().toLowerCase();
      if (!typing || !query) return normalized;
      if (filter) return normalized.filter((option) => filter(option, text));
      return normalized.filter(
        (option) =>
          option.label.toLowerCase().includes(query) || option.value.toLowerCase().includes(query),
      );
    }, [normalized, text, typing, filter]);

    const ids = useFieldIds({ id, hint, error, describedBy });
    const listboxId = `${ids.controlId}-listbox`;
    const optionId = (index: number) => `${listboxId}-opt-${index}`;
    const presence = usePresence<HTMLDivElement>(open && !disabled);

    const close = () => {
      setOpen(false);
      setActiveIndex(-1);
    };

    usePosition({
      open: presence.present,
      anchorRef: fieldRef,
      floatingRef: presence.ref,
      matchWidth: true,
    });
    useOverlay({
      open: open && !disabled,
      contentRef: presence.ref,
      triggerRef: fieldRef,
      restoreFocus: false,
      onEscape: (event) => {
        event.preventDefault();
        close();
      },
      onOutside: close,
    });

    const select = (index: number) => {
      const option = filtered[index];
      if (!option) return;
      setTyping(false);
      setText(option.label);
      onSelect?.(option.value);
      close();
    };

    const activate = (index: number) => {
      setActiveIndex(index);
      document.getElementById(optionId(index))?.scrollIntoView?.({ block: 'nearest' });
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      const last = filtered.length - 1;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!open) setOpen(true);
        else if (last < 0) return;
        else if (event.key === 'ArrowDown') activate(activeIndex >= last ? 0 : activeIndex + 1);
        else activate(activeIndex <= 0 ? last : activeIndex - 1);
      } else if (event.key === 'Enter' && open && activeIndex >= 0) {
        event.preventDefault();
        select(activeIndex);
      } else if (event.key === 'Tab') {
        close();
      }
    };

    return (
      <FieldFrame
        ids={ids}
        label={label}
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
      >
        <FieldControl
          ref={fieldRef}
          size={size}
          variant={variant}
          invalid={ids.invalid}
          disabled={disabled}
          startAdornment={startAdornment}
          endAdornment={loading ? <Spinner size="sm" color="secondary" /> : undefined}
        >
          <input
            ref={mergedRef}
            id={ids.controlId}
            type="text"
            autoComplete="off"
            className={cn(fieldStyles.input, className)}
            disabled={disabled}
            required={required}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
            value={text}
            onChange={(event) => {
              setTyping(true);
              setText(event.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={composeHandlers(onFocus, () => setOpen(true))}
            onClick={composeHandlers(onClick, () => setOpen(true))}
            onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
          />
        </FieldControl>
        {presence.present && (
          <BodyPortal>
            <div ref={presence.ref} className={floating.surface} data-state={presence.state}>
              <ul
                id={listboxId}
                role="listbox"
                aria-label={typeof label === 'string' ? label : 'Suggestions'}
                style={{ margin: 0, padding: 0, listStyle: 'none' }}
              >
                {filtered.map((option, index) => (
                  <li
                    key={option.value}
                    id={optionId(index)}
                    role="option"
                    aria-selected={index === activeIndex}
                    className={cn(floating.option, index === activeIndex && floating.optionActive)}
                    onMouseMove={() => setActiveIndex(index)}
                    onMouseDown={(event) => {
                      // Selecting on press keeps focus in the input
                      event.preventDefault();
                      select(index);
                    }}
                  >
                    <span className={floating.optionLabel}>{option.label}</span>
                  </li>
                ))}
              </ul>
              {filtered.length === 0 && (
                <div className={floating.empty} role="status">
                  {loading ? 'Loading' : emptyMessage}
                </div>
              )}
            </div>
          </BodyPortal>
        )}
      </FieldFrame>
    );
  },
);

Autocomplete.displayName = 'Autocomplete';

export type { AutocompleteProps, AutocompleteOption } from './Autocomplete.types';
