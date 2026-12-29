import type { HTMLAttributes, ReactNode } from 'react';

export type TimelineItemData = {
  title: ReactNode;
  description?: ReactNode;
  /** Text shown for when it happened. */
  time?: ReactNode;
  /** Machine-readable version of `time`. */
  dateTime?: string;
  icon?: ReactNode;
  /** Highlight as current. */
  active?: boolean;
};

export type TimelineProps = HTMLAttributes<HTMLOListElement> & {
  /** Events in order. Leave out to pass `TimelineItem` children. */
  items?: TimelineItemData[];
  className?: string;
  children?: ReactNode;
};

export type TimelineItemProps = Omit<HTMLAttributes<HTMLLIElement>, 'title'> & {
  /** Heading level for the title. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5';
  /** What happened. */
  title: ReactNode;
  /** More about the event. */
  description?: ReactNode;
  /** Text shown for when it happened. */
  time?: ReactNode;
  /** Machine-readable version of `time`. */
  dateTime?: string;
  /** Icon in place of the dot. */
  icon?: ReactNode;
  /** Highlight as current. */
  active?: boolean;
  className?: string;
  children?: ReactNode;
};
