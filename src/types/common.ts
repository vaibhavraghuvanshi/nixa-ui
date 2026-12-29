import type {
  ComponentPropsWithRef,
  ComponentPropsWithoutRef,
  ElementType,
  ReactElement,
} from 'react';

export type SpaceToken = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
export type SizeToken = 'sm' | 'md' | 'lg';

export type PolymorphicProps<E extends ElementType, P = object> = P &
  Omit<ComponentPropsWithoutRef<E>, keyof P | 'as'> & {
    /** Element or component to render instead of the default. */
    as?: E;
  };

/**
 * A component whose other props follow its `as` element. `forwardRef` alone
 * loses that link and then accepts any prop at all.
 */
export interface PolymorphicComponent<
  Default extends Allowed,
  OwnProps,
  Allowed extends ElementType = ElementType,
> {
  <E extends Allowed = Default>(
    props: Omit<OwnProps, 'as'> & { as?: E } & Omit<
        ComponentPropsWithoutRef<E>,
        keyof OwnProps | 'as'
      > & { ref?: ComponentPropsWithRef<E>['ref'] },
  ): ReactElement | null;
  displayName?: string;
}

export type PolymorphicRef<E extends ElementType> = ComponentPropsWithoutRef<E>['ref'];

export function spaceVar(value?: SpaceToken | string | number): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return `var(--nixa-space-${value})`;
  return value;
}

export type AsChildProps = {
  asChild?: boolean;
  children?: ReactElement;
};
