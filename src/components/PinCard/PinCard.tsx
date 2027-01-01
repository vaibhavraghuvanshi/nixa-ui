import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import link from '../../internal/cardLink.module.css';
import { cn } from '../../utils/cn';
import styles from './PinCard.module.css';

export interface PinCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Short text on the pin, such as an address or "View project". */
  label: ReactNode;
  /** What the card is about. Put a link in it to make the whole card clickable. */
  title: ReactNode;
  /** A sentence below the title. */
  description?: ReactNode;
  /** Picture or anything else, below the text. */
  media?: ReactNode;
  /** Heading level of the title. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5';
}

/** A card that leans back and raises a labelled pin on hover and focus. */
export const PinCard = forwardRef<HTMLDivElement, PinCardProps>(
  (
    { label, title, description, media, headingLevel: Title = 'h3', className, children, ...rest },
    ref,
  ) => (
    <div ref={ref} className={cn(styles.root, className)} {...rest}>
      <div className={styles.card}>
        <Title className={link.title}>{title}</Title>
        {description && <p className={styles.description}>{description}</p>}
        {media && <div className={cn(styles.media, link.above)}>{media}</div>}
        {children && <div className={link.above}>{children}</div>}
      </div>
      <div className={styles.pin}>
        <span className={styles.label}>{label}</span>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.dot} aria-hidden="true" />
      </div>
    </div>
  ),
);

PinCard.displayName = 'PinCard';
