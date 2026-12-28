import { cloneElement, forwardRef, isValidElement } from 'react';
import { cn } from '../../utils/cn';
import type { IconChildProps, IconProps } from './Icon.types';
import { resolveIconSize } from './Icon.types';
import styles from './Icon.module.css';

export const Icon = forwardRef<HTMLSpanElement, IconProps>(
  ({ size = 'md', label, color = 'default', className, children, ...rest }, ref) => {
    const dimension = resolveIconSize(size);

    const icon = isValidElement<IconChildProps>(children)
      ? cloneElement(children, {
          style: {
            ...children.props.style,
            width: dimension,
            height: dimension,
          },
          'aria-hidden': true,
        })
      : children;

    return (
      <span
        ref={ref}
        className={cn(styles.icon, styles[color], className)}
        role={label ? 'img' : undefined}
        aria-hidden={label ? undefined : true}
        aria-label={label}
        {...rest}
      >
        {icon}
      </span>
    );
  },
);

Icon.displayName = 'Icon';

export type { IconProps, IconSize, IconColor } from './Icon.types';
