import type { ElementType } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import type { TextProps, TextOwnProps } from './Text.types';
import type { PolymorphicComponent } from '../../types/common';
import styles from './Text.module.css';

const defaultElement = 'p';

export const Text = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as,
      size = 'md',
      weight = 'regular',
      color = 'default',
      align,
      truncate = false,
      lineClamp,
      mono = false,
      className,
      style,
      children,
      ...rest
    }: TextProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = (as ?? defaultElement) as ElementType;

    const inlineStyle = mergeStyles(
      {
        textAlign: align,
        WebkitLineClamp: lineClamp,
      },
      style,
    );

    return (
      <Component
        ref={ref}
        className={cn(
          styles.text,
          size === '2xl' ? styles.xl2 : styles[size],
          styles[weight],
          styles[color],
          truncate && styles.truncate,
          Boolean(lineClamp) && styles.clamp,
          mono && styles.mono,
          className,
        )}
        style={inlineStyle}
        {...rest}
      >
        {children}
      </Component>
    );
  },
) as PolymorphicComponent<'p', TextOwnProps>;

Text.displayName = 'Text';

export type { TextProps, TextSize, TextWeight, TextColor } from './Text.types';
