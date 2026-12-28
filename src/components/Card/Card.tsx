import { forwardRef } from 'react';
import { Slot } from '../../internal/Slot';
import { cn } from '../../utils/cn';
import type {
  CardBodyProps,
  CardFooterProps,
  CardHeaderProps,
  CardPadding,
  CardProps,
  CardRadius,
  CardVariant,
} from './Card.types';
import styles from './Card.module.css';

const paddingClassMap: Record<Exclude<CardPadding, 'none'>, string> = {
  0: styles.padding0,
  1: styles.padding1,
  2: styles.padding2,
  3: styles.padding3,
  4: styles.padding4,
  5: styles.padding5,
  6: styles.padding6,
  8: styles.padding8,
  10: styles.padding10,
  12: styles.padding12,
};

const variantClass: Record<CardVariant, string> = {
  outlined: styles.outlined,
  elevated: styles.elevated,
  filled: styles.filled,
  glass: styles.glass,
};

const radiusClass: Record<CardRadius, string> = {
  none: styles.radiusNone,
  sm: styles.radiusSm,
  md: styles.radiusMd,
  lg: styles.radiusLg,
  xl: styles.radiusXl,
  '2xl': styles.radius2xl,
};

const footerAlignClass = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
  between: styles.alignBetween,
};

function getShadowClass(shadow: CardProps['shadow']): string | false {
  if (!shadow) return false;
  if (shadow === true || shadow === 'md') return styles.shadowMd;
  if (shadow === 'sm') return styles.shadowSm;
  if (shadow === 'lg') return styles.shadowLg;
  return false;
}

function getPaddingClass(padding: CardPadding | undefined): string | false {
  if (padding === undefined || padding === 'none') return false;
  return paddingClassMap[padding];
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'outlined',
      radius,
      hoverable = false,
      border = true,
      shadow = false,
      padding,
      asChild = false,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const Root = (asChild ? Slot : 'div') as 'div';
    return (
      <Root
        ref={ref}
        className={cn(
          styles.card,
          variantClass[variant],
          radius && radiusClass[radius],
          border && variant === 'outlined' && styles.withBorder,
          hoverable && styles.hoverable,
          getShadowClass(shadow),
          getPaddingClass(padding),
          className,
        )}
        data-variant={variant}
        {...rest}
      >
        {children}
      </Root>
    );
  },
);

Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ divided = false, className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(styles.header, divided && styles.headerDivided, className)}
      {...rest}
    >
      {children}
    </div>
  ),
);

CardHeader.displayName = 'CardHeader';

export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...rest }, ref) => (
    <div ref={ref} className={cn(styles.body, className)} {...rest}>
      {children}
    </div>
  ),
);

CardBody.displayName = 'CardBody';

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ divided = false, align = 'start', className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(
        styles.footer,
        divided && styles.footerDivided,
        footerAlignClass[align],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  ),
);

CardFooter.displayName = 'CardFooter';

export type {
  CardProps,
  CardHeaderProps,
  CardBodyProps,
  CardFooterProps,
  CardPadding,
  CardVariant,
  CardRadius,
} from './Card.types';
