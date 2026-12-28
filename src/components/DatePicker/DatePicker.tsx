import { forwardRef, useRef, useState } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { BodyPortal } from '../../internal/BodyPortal';
import { FieldFrame, fieldControlClass, fieldStyles, useFieldIds } from '../../internal/Field';
import floating from '../../internal/floating.module.css';
import { CalendarIcon, CloseIcon } from '../../internal/icons';
import { useOverlay } from '../../internal/useOverlay';
import { usePosition } from '../../internal/usePosition';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { joinIds, useMergedRefs } from '../../utils/compose';
import { Calendar } from '../Calendar';
import { safeLocale, toISODate, validDate } from '../Calendar/dates';
import type { DatePickerProps } from './DatePicker.types';
import styles from './DatePicker.module.css';

export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      value: valueProp,
      defaultValue = null,
      onChange,
      placeholder = 'Pick a date',
      format = { dateStyle: 'medium' },
      clearable = false,
      name,
      id,
      disabled = false,
      required,
      placement = 'bottom-start',
      locale = 'en-US',
      minDate,
      maxDate,
      isDateDisabled,
      weekStartsOn,
      className,
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState<Date | null>({
      value: validDate(valueProp),
      defaultValue: validDate(defaultValue),
      onChange,
    });
    const [open, setOpen] = useState(false);
    const ids = useFieldIds({ id, hint, error });
    const triggerRef = useRef<HTMLButtonElement>(null);
    const mergedRef = useMergedRefs(ref, triggerRef);
    const presence = usePresence<HTMLDivElement>(open);
    const popupId = `${ids.controlId}-calendar`;

    usePosition({
      open: presence.present,
      anchorRef: triggerRef,
      floatingRef: presence.ref,
      placement,
    });
    useOverlay({
      open,
      contentRef: presence.ref,
      triggerRef,
      onEscape: (event) => {
        event.preventDefault();
        setOpen(false);
      },
      onOutside: () => setOpen(false),
      initialFocus: true,
    });

    const formatted =
      value &&
      (typeof format === 'function'
        ? format(value)
        : new Intl.DateTimeFormat(safeLocale(locale), format).format(value));
    const showClear = clearable && value !== null && !disabled;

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
        <div className={styles.control}>
          <button
            ref={mergedRef}
            id={ids.controlId}
            type="button"
            className={cn(
              fieldControlClass({ size, variant, invalid: ids.invalid, disabled }),
              fieldStyles.trigger,
              styles.trigger,
              fullWidth && styles.fullWidth,
              showClear && styles.withClear,
            )}
            disabled={disabled}
            onClick={() => setOpen(!open)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? popupId : undefined}
            aria-labelledby={label ? joinIds(ids.labelId, ids.controlId) : undefined}
            aria-describedby={ids.describedBy}
          >
            <CalendarIcon className={styles.icon} />
            <span className={cn(styles.value, !formatted && fieldStyles.placeholder)}>
              {formatted ?? placeholder}
            </span>
          </button>
          {showClear && (
            <button
              type="button"
              className={styles.clear}
              aria-label="Clear date"
              onClick={() => {
                setValue(null);
                triggerRef.current?.focus();
              }}
            >
              <CloseIcon size={14} />
            </button>
          )}
        </div>
        {name && !disabled && (
          <input type="hidden" name={name} value={value ? toISODate(value) : ''} />
        )}
        {presence.present && (
          <BodyPortal>
            <div
              ref={presence.ref}
              id={popupId}
              role="dialog"
              aria-label="Choose a date"
              tabIndex={-1}
              className={cn(floating.surface, styles.popup)}
              data-state={presence.state}
            >
              <Calendar
                bordered={false}
                value={value}
                onChange={(date) => {
                  setValue(date);
                  setOpen(false);
                }}
                {...{ minDate, maxDate, isDateDisabled, weekStartsOn, locale }}
              />
            </div>
          </BodyPortal>
        )}
      </FieldFrame>
    );
  },
);

DatePicker.displayName = 'DatePicker';

export type { DatePickerProps } from './DatePicker.types';
