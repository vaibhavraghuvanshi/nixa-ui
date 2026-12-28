import type { ElementType } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import { spaceVar, type SpaceToken } from '../../types/common';
import type { BoxProps, BoxOwnProps } from './Box.types';
import type { PolymorphicComponent } from '../../types/common';
import styles from './Box.module.css';

const defaultElement = 'div';

export const Box = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as,
      p,
      px,
      py,
      pt,
      pr,
      pb,
      pl,
      m,
      mx,
      my,
      mt,
      mr,
      mb,
      ml,
      w,
      h,
      minW,
      minH,
      maxW,
      maxH,
      bg,
      color,
      rounded,
      border,
      shadow,
      display,
      className,
      style,
      children,
      ...rest
    }: BoxProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = (as ?? defaultElement) as ElementType;

    const inlineStyle = mergeStyles(
      {
        padding: spaceVar(p as SpaceToken | undefined),
        paddingInline: spaceVar(px as SpaceToken | undefined),
        paddingBlock: spaceVar(py as SpaceToken | undefined),
        paddingTop: spaceVar(pt as SpaceToken | undefined),
        paddingRight: spaceVar(pr as SpaceToken | undefined),
        paddingBottom: spaceVar(pb as SpaceToken | undefined),
        paddingLeft: spaceVar(pl as SpaceToken | undefined),
        margin: spaceVar(m as SpaceToken | undefined),
        marginInline: spaceVar(mx as SpaceToken | undefined),
        marginBlock: spaceVar(my as SpaceToken | undefined),
        marginTop: spaceVar(mt as SpaceToken | undefined),
        marginRight: spaceVar(mr as SpaceToken | undefined),
        marginBottom: spaceVar(mb as SpaceToken | undefined),
        marginLeft: spaceVar(ml as SpaceToken | undefined),
        width: w,
        height: h,
        minWidth: minW,
        minHeight: minH,
        maxWidth: maxW,
        maxHeight: maxH,
        backgroundColor: bg,
        color,
        borderRadius:
          rounded === true ? 'var(--nixa-radius-md)' : rounded === false ? undefined : rounded,
        border:
          border === true
            ? '1px solid var(--nixa-color-border)'
            : border === false
              ? undefined
              : border,
        boxShadow:
          shadow === true
            ? 'var(--nixa-shadow-md)'
            : shadow === 'sm'
              ? 'var(--nixa-shadow-sm)'
              : shadow === 'lg'
                ? 'var(--nixa-shadow-lg)'
                : shadow === 'md'
                  ? 'var(--nixa-shadow-md)'
                  : shadow === false
                    ? undefined
                    : shadow,
        display,
      },
      style,
    );

    return (
      <Component ref={ref} className={cn(styles.box, className)} style={inlineStyle} {...rest}>
        {children}
      </Component>
    );
  },
) as PolymorphicComponent<'div', BoxOwnProps>;

Box.displayName = 'Box';

export type { BoxProps } from './Box.types';
