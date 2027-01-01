import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import link from '../../internal/cardLink.module.css';
import type { SpaceToken } from '../../types/common';
import { spaceVar } from '../../types';
import { cn } from '../../utils/cn';
import styles from './BentoGrid.module.css';

export interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Columns when there is room. Narrow places get two, then one. */
  columns?: 2 | 3 | 4;
  /** Space between the boxes. */
  gap?: SpaceToken;
  /** Smallest height of a row. Rows grow with their content. */
  rowHeight?: string;
}

/** Boxes of different sizes in one grid. */
export const BentoGrid = forwardRef<HTMLDivElement, BentoGridProps>(
  ({ columns = 3, gap = 4, rowHeight = '13rem', className, style, children, ...rest }, ref) => (
    <div ref={ref} className={cn(styles.container, className)} style={style} {...rest}>
      <div
        className={styles.grid}
        style={
          {
            '--nixa-bento-columns': columns,
            '--nixa-bento-gap': spaceVar(gap),
            '--nixa-bento-row': rowHeight,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  ),
);

BentoGrid.displayName = 'BentoGrid';

export interface BentoItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What the box is about. Put a link in it to make the whole box clickable. */
  title?: ReactNode;
  /** A sentence below the title. */
  description?: ReactNode;
  /** Icon above the title. */
  icon?: ReactNode;
  /** Picture, chart or anything else, filling the top of the box. */
  media?: ReactNode;
  /** Columns to take. */
  colSpan?: 1 | 2 | 3 | 4;
  /** Rows to take. */
  rowSpan?: 1 | 2 | 3;
  /** Heading level of the title. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5';
}

export const BentoItem = forwardRef<HTMLDivElement, BentoItemProps>(
  (
    {
      title,
      description,
      icon,
      media,
      colSpan = 1,
      rowSpan = 1,
      headingLevel: Title = 'h3',
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(styles.item, className)}
      style={
        { '--nixa-bento-col': colSpan, '--nixa-bento-rows': rowSpan, ...style } as CSSProperties
      }
      {...rest}
    >
      {media && <div className={cn(styles.media, link.above)}>{media}</div>}
      <div className={styles.text}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        {title && <Title className={link.title}>{title}</Title>}
        {description && <p className={styles.description}>{description}</p>}
        {children && <div className={cn(styles.extra, link.above)}>{children}</div>}
      </div>
    </div>
  ),
);

BentoItem.displayName = 'BentoItem';
