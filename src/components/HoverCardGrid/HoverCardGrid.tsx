import {
  forwardRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import link from '../../internal/cardLink.module.css';
import type { SpaceToken } from '../../types/common';
import { spaceVar } from '../../types';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import styles from './HoverCardGrid.module.css';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HoverCardGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Smallest width of a card. As many as fit go in a row. */
  minChildWidth?: string;
  /** Space between the cards. */
  gap?: SpaceToken;
}

/** Cards with one highlight that slides to the card under the pointer or focus. */
export const HoverCardGrid = forwardRef<HTMLDivElement, HoverCardGridProps>(
  (
    {
      minChildWidth = '16rem',
      gap = 4,
      className,
      style,
      children,
      onPointerOver,
      onPointerLeave,
      onFocus,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const [box, setBox] = useState<Box | null>(null);
    const [active, setActive] = useState(false);

    const moveTo = (event: PointerEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
      const card = (event.target as Element).closest<HTMLElement>('[data-hover-card]');
      if (!card || card.offsetParent !== event.currentTarget) return;
      setBox({
        x: card.offsetLeft,
        y: card.offsetTop,
        width: card.offsetWidth,
        height: card.offsetHeight,
      });
      setActive(true);
    };

    return (
      <div
        ref={ref}
        className={cn(styles.grid, className)}
        style={
          {
            '--nixa-hover-grid-min': minChildWidth,
            '--nixa-hover-grid-gap': spaceVar(gap),
            ...style,
          } as CSSProperties
        }
        onPointerOver={composeHandlers(onPointerOver, (event) => {
          if (event.pointerType !== 'touch') moveTo(event);
        })}
        onPointerLeave={composeHandlers(onPointerLeave, () => setActive(false))}
        onFocus={composeHandlers(onFocus, moveTo)}
        onBlur={composeHandlers(onBlur, (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setActive(false);
        })}
        {...rest}
      >
        {box && (
          <span
            className={styles.highlight}
            data-active={active || undefined}
            aria-hidden="true"
            style={{
              width: box.width,
              height: box.height,
              transform: `translate(${box.x}px, ${box.y}px)`,
            }}
          />
        )}
        {children}
      </div>
    );
  },
);

HoverCardGrid.displayName = 'HoverCardGrid';

export interface HoverCardItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What the card is about. Put a link in it to make the whole card clickable. */
  title?: ReactNode;
  /** A sentence below the title. */
  description?: ReactNode;
  /** Icon above the title. */
  icon?: ReactNode;
  /** Heading level of the title. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5';
}

export const HoverCardItem = forwardRef<HTMLDivElement, HoverCardItemProps>(
  ({ title, description, icon, headingLevel: Title = 'h3', className, children, ...rest }, ref) => (
    <div ref={ref} className={cn(styles.item, className)} data-hover-card="" {...rest}>
      <div className={styles.card}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        {title && <Title className={link.title}>{title}</Title>}
        {description && <p className={styles.description}>{description}</p>}
        {children && <div className={link.above}>{children}</div>}
      </div>
    </div>
  ),
);

HoverCardItem.displayName = 'HoverCardItem';
