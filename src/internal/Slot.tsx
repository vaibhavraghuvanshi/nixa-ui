import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { cn } from '../utils/cn';
import { mergeRefs } from '../utils/compose';

type AnyProps = Record<string, unknown>;

/** Child props win, except handlers (both run), className and style (merged). */
export function mergeSlotProps(slot: AnyProps, child: AnyProps): AnyProps {
  const merged: AnyProps = { ...slot };
  Object.keys(child).forEach((key) => {
    const ours = slot[key];
    const theirs = child[key];
    if (/^on[A-Z]/.test(key) && typeof ours === 'function' && typeof theirs === 'function') {
      merged[key] = (...args: unknown[]) => {
        theirs(...args);
        const event = args[0] as { defaultPrevented?: boolean } | undefined;
        if (!event?.defaultPrevented) ours(...args);
      };
    } else if (key === 'className') {
      merged[key] = cn(ours as string, theirs as string);
    } else if (key === 'style') {
      merged[key] = { ...(ours as CSSProperties), ...(theirs as CSSProperties) };
    } else if (theirs !== undefined) {
      merged[key] = theirs;
    }
  });
  return merged;
}

function childRef(child: ReactElement): Ref<unknown> | undefined {
  // React 19 moved `ref` onto props; reading `element.ref` there warns.
  const props = child.props as { ref?: Ref<unknown> };
  if (props.ref) return props.ref;
  const descriptor = Object.getOwnPropertyDescriptor(child, 'ref');
  return descriptor && !descriptor.get ? (descriptor.value as Ref<unknown>) : undefined;
}

/** Renders its only child with the slot's props merged in (the `asChild` pattern). */
export const Slot = forwardRef<HTMLElement, HTMLAttributes<HTMLElement> & { children?: ReactNode }>(
  ({ children, ...slotProps }, ref) => {
    const child = Children.only(children);
    if (!isValidElement(child)) return null;
    const theirs = childRef(child);
    return cloneElement(child as ReactElement<AnyProps>, {
      ...mergeSlotProps(slotProps as AnyProps, child.props as AnyProps),
      ref: theirs ? mergeRefs(ref as Ref<unknown>, theirs) : ref,
    });
  },
);

Slot.displayName = 'Slot';
