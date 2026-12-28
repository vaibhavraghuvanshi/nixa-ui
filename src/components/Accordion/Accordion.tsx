import { createContext, forwardRef, useCallback, useContext, useId, useMemo } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { ChevronDownIcon } from '../../internal/icons';
import { moveFocus } from '../../internal/rovingFocus';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import { Collapse } from '../Collapse';
import type {
  AccordionContentProps,
  AccordionContextValue,
  AccordionItemContextValue,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
  AccordionType,
} from './Accordion.types';
import styles from './Accordion.module.css';

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function normalizeValue(type: AccordionType, value?: string | string[]): string[] {
  if (value === undefined) return [];
  if (type === 'single') {
    return typeof value === 'string' && value ? [value] : [];
  }
  return Array.isArray(value) ? value : value ? [value] : [];
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      type = 'single',
      value,
      defaultValue,
      onValueChange,
      variant = 'separated',
      onKeyDown,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const [rawValue, setRawValue] = useControllableState<string | string[]>({
      value,
      defaultValue: defaultValue ?? [],
      onChange: onValueChange,
    });
    const openItems = useMemo(() => normalizeValue(type, rawValue), [type, rawValue]);

    const toggleItem = useCallback(
      (itemValue: string) => {
        const rest = openItems.filter((item) => item !== itemValue);
        const isOpen = rest.length !== openItems.length;
        if (type === 'single') setRawValue(isOpen ? '' : itemValue);
        else setRawValue(isOpen ? rest : [...rest, itemValue]);
      },
      [openItems, setRawValue, type],
    );

    const contextValue = useMemo<AccordionContextValue>(
      () => ({ type, openItems, toggleItem }),
      [type, openItems, toggleItem],
    );

    return (
      <AccordionContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={cn(styles.accordion, styles[variant], className)}
          onKeyDown={composeHandlers(onKeyDown, (event) => {
            const target = event.target as HTMLElement;
            if (!target.matches('[data-accordion-trigger]')) return;
            moveFocus(event, event.currentTarget, {
              selector: '[data-accordion-trigger]:not(:disabled)',
            });
          })}
          {...rest}
        >
          {children}
        </div>
      </AccordionContext.Provider>
    );
  },
);

Accordion.displayName = 'Accordion';

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ value, disabled = false, className, children, ...rest }, ref) => {
    const accordion = useContext(AccordionContext);
    if (!accordion) {
      throw new Error('AccordionItem must be used within an Accordion');
    }

    const isOpen = accordion.openItems.includes(value);
    const id = useId();

    const itemContext = useMemo<AccordionItemContextValue>(
      () => ({ value, disabled, isOpen, id }),
      [value, disabled, isOpen, id],
    );

    return (
      <AccordionItemContext.Provider value={itemContext}>
        <div
          ref={ref}
          className={cn(styles.item, disabled && styles.itemDisabled, className)}
          data-state={isOpen ? 'open' : 'closed'}
          {...rest}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    );
  },
);

AccordionItem.displayName = 'AccordionItem';

export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ headingLevel: Heading = 'h3', className, children, onClick, ...rest }, ref) => {
    const accordion = useContext(AccordionContext);
    const item = useContext(AccordionItemContext);

    if (!accordion || !item) {
      throw new Error('AccordionTrigger must be used within an AccordionItem');
    }

    return (
      <Heading className={styles.heading}>
        <button
          ref={ref}
          type="button"
          id={`${item.id}-trigger`}
          data-accordion-trigger=""
          className={cn(styles.trigger, className)}
          disabled={item.disabled}
          {...rest}
          aria-expanded={item.isOpen}
          aria-controls={`${item.id}-content`}
          onClick={composeHandlers(onClick, () => accordion.toggleItem(item.value))}
        >
          <span>{children}</span>
          <ChevronDownIcon className={cn(styles.icon, item.isOpen && styles.iconOpen)} />
        </button>
      </Heading>
    );
  },
);

AccordionTrigger.displayName = 'AccordionTrigger';

export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, ...rest }, ref) => {
    const item = useContext(AccordionItemContext);
    if (!item) {
      throw new Error('AccordionContent must be used within an AccordionItem');
    }

    return (
      <Collapse
        ref={ref}
        open={item.isOpen}
        id={`${item.id}-content`}
        role="region"
        aria-labelledby={`${item.id}-trigger`}
        {...rest}
      >
        <div className={cn(styles.content, className)}>{children}</div>
      </Collapse>
    );
  },
);

AccordionContent.displayName = 'AccordionContent';

export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
  AccordionType,
} from './Accordion.types';
