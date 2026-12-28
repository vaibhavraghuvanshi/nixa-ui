import { Children, forwardRef, useState } from 'react';
import { cn } from '../../utils/cn';
import type { AvatarGroupProps, AvatarProps } from './Avatar.types';
import { getInitials } from './Avatar.types';
import styles from './Avatar.module.css';

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    { src, alt, name, size = 'md', rounded = 'full', className, imgProps, status, ...rest },
    ref,
  ) => {
    // Remember which URL failed, so a new `src` gets its own chance
    const [failedSrc, setFailedSrc] = useState<string>();
    const showImage = Boolean(src) && failedSrc !== src;
    const initials = getInitials(name ?? alt ?? '?');
    const label = [alt ?? name ?? initials, status].filter(Boolean).join(', ');

    return (
      <span
        ref={ref}
        role="img"
        aria-label={label}
        className={cn(
          styles.avatar,
          styles[size],
          rounded === 'full' ? styles.roundedFull : styles.roundedMd,
          className,
        )}
        {...rest}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? name ?? ''}
            className={styles.image}
            {...imgProps}
            onError={(event) => {
              setFailedSrc(src);
              imgProps?.onError?.(event);
            }}
          />
        ) : (
          <span className={styles.initials} aria-hidden="true">
            {initials}
          </span>
        )}
        {status && <span className={cn(styles.status, styles[status])} />}
      </span>
    );
  },
);

Avatar.displayName = 'Avatar';

/** Overlapping stack of avatars with a "+N" overflow. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max = 4, total, size = 'md', className, children, ...rest }, ref) => {
    const items = Children.toArray(children);
    const visible = items.slice(0, max);
    const hidden = (total ?? items.length) - visible.length;

    return (
      <div ref={ref} role="group" className={cn(styles.group, className)} {...rest}>
        {visible}
        {hidden > 0 && (
          <span
            role="img"
            aria-label={`${hidden} more`}
            className={cn(styles.avatar, styles[size], styles.roundedFull)}
          >
            <span className={styles.initials}>+{hidden}</span>
          </span>
        )}
      </div>
    );
  },
);

AvatarGroup.displayName = 'AvatarGroup';

export type {
  AvatarProps,
  AvatarGroupProps,
  AvatarStatus,
  AvatarSize,
  AvatarRounded,
} from './Avatar.types';
export { getInitials } from './Avatar.types';
