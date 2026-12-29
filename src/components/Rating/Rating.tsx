import { forwardRef, useId, useState, type HTMLAttributes } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { StarIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import styles from './Rating.module.css';

export interface RatingProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Controlled number of stars. */
  value?: number;
  /** Stars chosen at first when uncontrolled. */
  defaultValue?: number;
  /** Called with the number of stars. */
  onChange?: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Overall size. */
  size?: 'sm' | 'md' | 'lg';
  /** Show a score, including fractions such as 4.3. */
  readOnly?: boolean;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Submit the value with a form. */
  name?: string;
  /** Accessible name of the group. */
  label?: string;
}

const pixels = { sm: 16, md: 20, lg: 28 };

export const Rating = forwardRef<HTMLDivElement, RatingProps>(
  (
    {
      value: valueProp,
      defaultValue = 0,
      onChange,
      max = 5,
      size = 'md',
      readOnly = false,
      disabled = false,
      name,
      label = 'Rating',
      className,
      ...rest
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState({ value: valueProp, defaultValue, onChange });
    const [hovered, setHovered] = useState(0);
    const generatedName = useId();
    const stars = Array.from({ length: max }, (_, index) => index + 1);
    const shown = hovered || value;

    const star = (position: number) => (
      <span className={styles.star}>
        <StarIcon size={pixels[size]} />
        <span
          className={styles.fill}
          style={{ width: `${Math.min(Math.max(shown - position + 1, 0), 1) * 100}%` }}
        >
          <StarIcon size={pixels[size]} fill="currentColor" />
        </span>
      </span>
    );

    if (readOnly) {
      return (
        <div
          ref={ref}
          role="img"
          aria-label={`${label}: ${value} out of ${max}`}
          className={cn(styles.root, className)}
          {...rest}
        >
          {stars.map((position) => (
            <span key={position} className={styles.item}>
              {star(position)}
            </span>
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label={label}
        className={cn(styles.root, disabled && styles.disabled, className)}
        onMouseLeave={() => setHovered(0)}
        {...rest}
      >
        {stars.map((position) => (
          <label
            key={position}
            className={cn(styles.item, styles.choice)}
            onMouseEnter={() => !disabled && setHovered(position)}
          >
            <input
              type="radio"
              className={styles.input}
              name={name ?? generatedName}
              value={position}
              checked={value === position}
              disabled={disabled}
              aria-label={`${position} ${position === 1 ? 'star' : 'stars'}`}
              onChange={() => {
                setHovered(0);
                setValue(position);
              }}
            />
            {star(position)}
          </label>
        ))}
      </div>
    );
  },
);

Rating.displayName = 'Rating';
