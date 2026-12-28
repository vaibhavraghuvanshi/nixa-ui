import { forwardRef, useRef, useState, type ChangeEvent } from 'react';
import { fieldStyles } from '../../internal/Field';
import { CloseIcon, SearchIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { setNativeValue } from '../../utils/setNativeValue';
import { Input } from '../Input';
import { Spinner } from '../Spinner';
import type { SearchInputProps } from './SearchInput.types';
import styles from './SearchInput.module.css';

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      onClear,
      loading = false,
      disabled,
      readOnly,
      className,
      endAdornment,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(ref, inputRef);
    const [internalValue, setInternalValue] = useState(defaultValue ?? '');
    const currentValue = value ?? internalValue;
    const hasValue = String(currentValue).length > 0;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      setInternalValue(event.target.value);
      onChange?.(event);
    };

    const handleClear = () => {
      if (inputRef.current) {
        setNativeValue(inputRef.current, '');
        inputRef.current.focus();
      }
      onClear?.();
    };

    return (
      <Input
        ref={mergedRef}
        startAdornment={loading ? <Spinner size="sm" /> : <SearchIcon />}
        disabled={disabled}
        readOnly={readOnly}
        {...rest}
        type="search"
        value={currentValue}
        onChange={handleChange}
        className={cn(styles.input, className)}
        endAdornment={
          hasValue && !disabled && !readOnly ? (
            <>
              {endAdornment}
              <button
                type="button"
                className={fieldStyles.action}
                onClick={handleClear}
                aria-label="Clear search"
              >
                <CloseIcon size={14} />
              </button>
            </>
          ) : (
            endAdornment
          )
        }
      />
    );
  },
);

SearchInput.displayName = 'SearchInput';

export type { SearchInputProps } from './SearchInput.types';
