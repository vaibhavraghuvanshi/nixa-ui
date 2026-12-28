import { forwardRef } from 'react';
import { Slot } from '../../internal/Slot';
import { safeHref, safeRel } from '../../internal/url';
import { cn } from '../../utils/cn';
import type { LinkProps } from './Link.types';
import styles from './Link.module.css';

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      external = false,
      asChild = false,
      underline = 'hover',
      color = 'default',
      className,
      children,
      target,
      rel,
      ...rest
    },
    ref,
  ) => {
    const resolvedTarget = external ? '_blank' : target;
    const resolvedRel = safeRel(resolvedTarget, rel);

    const Root = (asChild ? Slot : 'a') as 'a';

    return (
      <Root
        ref={ref}
        href={safeHref(href)}
        target={resolvedTarget}
        rel={resolvedRel}
        className={cn(
          styles.link,
          styles[color],
          underline === 'always' && styles.underlineAlways,
          underline === 'hover' && styles.underlineHover,
          underline === 'none' && styles.underlineNone,
          className,
        )}
        {...rest}
      >
        {children}
      </Root>
    );
  },
);

Link.displayName = 'Link';

export type { LinkProps, LinkUnderline, LinkColor } from './Link.types';
