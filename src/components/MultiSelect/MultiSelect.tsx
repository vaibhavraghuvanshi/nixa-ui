import { forwardRef, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { BodyPortal } from '../../internal/BodyPortal';
import { EMPTY } from '../../internal/empty';
import { FieldFrame, fieldControlClass, fieldStyles, useFieldIds } from '../../internal/Field';
import floating from '../../internal/floating.module.css';
import { CheckIcon, ChevronsUpDownIcon } from '../../internal/icons';
import { useOverlay } from '../../internal/useOverlay';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { joinIds, useMergedRefs } from '../../utils/compose';
import type { MultiSelectProps } from './MultiSelect.types';
import styles from './MultiSelect.module.css';

export const MultiSelect = forwardRef<HTMLButtonElement, MultiSelectProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      options: optionsProp,
      value,
      defaultValue = [],
      onChange,
      placeholder = 'Select options',
      maxDisplayed = 2,
      emptyMessage = 'No options',
      disabled = false,
      required,
      name,
      id,
      className,
    },
    ref,
  ) => {
    const options = optionsProp ?? EMPTY;
    const [selection, setSelected] = useControllableState({ value, defaultValue, onChange });
    const selected = selection ?? EMPTY;
    // Checked once per option, so searching the list each time would add up
    const selectedSet = useMemo(() => new Set(selected), [selected]);
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const mergedRef = useMergedRefs(ref, triggerRef);
    const presence = usePresence<HTMLUListElement>(open);
    const typed = useRef({ text: '', at: 0 });

    const ids = useFieldIds({ id, hint, error });
    const listboxId = `${ids.controlId}-listbox`;
    const optionId = (index: number) => `${listboxId}-${index}`;
    const close = () => setOpen(false);

    usePosition({
      open: presence.present,
      anchorRef: triggerRef,
      floatingRef: presence.ref,
      matchWidth: true,
    });
    useOverlay({
      open,
      contentRef: presence.ref,
      triggerRef,
      initialFocus: presence.ref,
      onEscape: (event) => {
        event.preventDefault();
        close();
      },
      onOutside: close,
    });

    const enabled = options.flatMap((option, index) => (option.disabled ? [] : [index]));

    const show = () => {
      const firstSelected = options.findIndex(
        (option) => selectedSet.has(option.value) && !option.disabled,
      );
      setActiveIndex(firstSelected >= 0 ? firstSelected : (enabled[0] ?? -1));
      setOpen(true);
    };

    const toggleOption = (index: number) => {
      const option = options[index];
      if (!option || option.disabled) return;
      setSelected(
        selectedSet.has(option.value)
          ? selected.filter((item) => item !== option.value)
          : [...selected, option.value],
      );
    };

    const activate = (index: number | undefined) => {
      if (index === undefined) return;
      setActiveIndex(index);
      document.getElementById(optionId(index))?.scrollIntoView?.({ block: 'nearest' });
    };

    const handleListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
      const at = enabled.indexOf(activeIndex);
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          activate(enabled[Math.min(at + 1, enabled.length - 1)]);
          return;
        case 'ArrowUp':
          event.preventDefault();
          activate(enabled[Math.max(at - 1, 0)]);
          return;
        case 'Home':
          event.preventDefault();
          activate(enabled[0]);
          return;
        case 'End':
          event.preventDefault();
          activate(enabled[enabled.length - 1]);
          return;
        case 'Enter':
        case ' ':
          event.preventDefault();
          toggleOption(activeIndex);
          return;
        case 'Tab':
          // Hand focus back first, so Tab continues from the field
          triggerRef.current?.focus();
          close();
          return;
        case 'a':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            const all = enabled.map((index) => options[index].value);
            setSelected(all.every((item) => selectedSet.has(item)) ? [] : all);
            return;
          }
      }
      if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const now = Date.now();
        const text = now - typed.current.at > 600 ? '' : typed.current.text;
        typed.current = { text: text + event.key.toLowerCase(), at: now };
        activate(
          enabled.find((index) =>
            options[index].label.toLowerCase().startsWith(typed.current.text),
          ),
        );
      }
    };

    const chosen = options.filter((option) => selectedSet.has(option.value));

    return (
      <FieldFrame
        ids={ids}
        label={label}
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
        className={className}
      >
        <button
          ref={mergedRef}
          id={ids.controlId}
          type="button"
          className={cn(
            fieldControlClass({ size, variant, invalid: ids.invalid, disabled }),
            fieldStyles.trigger,
            styles.trigger,
          )}
          onClick={() => (open ? close() : show())}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              show();
            }
          }}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          aria-labelledby={label ? joinIds(ids.labelId, ids.controlId) : undefined}
          aria-describedby={ids.describedBy}
          data-invalid={ids.invalid || undefined}
        >
          <span className={styles.value}>
            {chosen.length === 0 && <span className={fieldStyles.placeholder}>{placeholder}</span>}
            {chosen.length > 0 &&
              chosen.length <= maxDisplayed &&
              chosen.map((option) => (
                <span key={option.value} className={styles.chip}>
                  {option.label}
                </span>
              ))}
            {chosen.length > maxDisplayed && `${chosen.length} selected`}
          </span>
          <ChevronsUpDownIcon className={styles.chevron} />
        </button>
        {name &&
          !disabled &&
          selected.map((item) => <input key={item} type="hidden" name={name} value={item} />)}
        {presence.present && (
          <BodyPortal>
            <ul
              ref={presence.ref}
              id={listboxId}
              role="listbox"
              tabIndex={-1}
              aria-multiselectable="true"
              aria-labelledby={label ? ids.labelId : ids.controlId}
              aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
              className={floating.surface}
              data-state={presence.state}
              onKeyDown={handleListKeyDown}
            >
              {options.map((option, index) => (
                <li
                  key={option.value}
                  id={optionId(index)}
                  role="option"
                  aria-selected={selectedSet.has(option.value)}
                  aria-disabled={option.disabled || undefined}
                  className={cn(
                    floating.option,
                    index === activeIndex && floating.optionActive,
                    option.disabled && floating.optionDisabled,
                  )}
                  // Keeps focus on the listbox, where the keyboard handling lives
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseMove={() => !option.disabled && setActiveIndex(index)}
                  onClick={() => toggleOption(index)}
                >
                  <span className={floating.optionLabel}>{option.label}</span>
                  <CheckIcon className={floating.optionCheck} />
                </li>
              ))}
              {options.length === 0 && (
                <li
                  role="option"
                  aria-selected="false"
                  aria-disabled="true"
                  className={floating.empty}
                >
                  {emptyMessage}
                </li>
              )}
            </ul>
          </BodyPortal>
        )}
      </FieldFrame>
    );
  },
);

MultiSelect.displayName = 'MultiSelect';

export type { MultiSelectProps, MultiSelectOption } from './MultiSelect.types';
