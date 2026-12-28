import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { TimelineItemProps, TimelineProps } from './Timeline.types';
import styles from './Timeline.module.css';

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(
  (
    {
      title,
      description,
      time,
      dateTime,
      icon,
      active = false,
      headingLevel: Title = 'h3',
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <li ref={ref} className={cn(styles.item, active && styles.active, className)} {...rest}>
      <span className={styles.marker} aria-hidden="true">
        {icon ?? <span className={styles.dot} />}
      </span>
      <div className={styles.content}>
        <div className={styles.header}>
          <Title className={styles.title}>{title}</Title>
          {time && (
            <time className={styles.time} dateTime={dateTime}>
              {time}
            </time>
          )}
        </div>
        {description && <p className={styles.description}>{description}</p>}
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </li>
  ),
);

TimelineItem.displayName = 'TimelineItem';

export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(
  ({ items, className, children, ...rest }, ref) => (
    <ol ref={ref} className={cn(styles.timeline, className)} {...rest}>
      {items
        ? items.map((item, index) => (
            <TimelineItem
              key={index}
              title={item.title}
              description={item.description}
              time={item.time}
              dateTime={item.dateTime}
              icon={item.icon}
              active={item.active}
            />
          ))
        : children}
    </ol>
  ),
);

Timeline.displayName = 'Timeline';

export type { TimelineProps, TimelineItemProps, TimelineItemData } from './Timeline.types';
