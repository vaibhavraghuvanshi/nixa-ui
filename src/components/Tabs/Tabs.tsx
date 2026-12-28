import { createContext, forwardRef, useContext, useId, useMemo } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { moveFocus } from '../../internal/rovingFocus';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import type {
  TabsContentProps,
  TabsContextValue,
  TabsListProps,
  TabsProps,
  TabsTriggerProps,
} from './Tabs.types';
import styles from './Tabs.module.css';

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error('Tabs compound components must be used within Tabs');
  }
  return ctx;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      value: valueProp,
      defaultValue = '',
      onValueChange,
      variant = 'underline',
      orientation = 'horizontal',
      activation = 'automatic',
      children,
      className,
      ...rest
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    });
    const baseId = useId();
    const context = useMemo(
      () => ({ value, onValueChange: setValue, baseId, variant, orientation, activation }),
      [value, setValue, baseId, variant, orientation, activation],
    );

    return (
      <TabsContext.Provider value={context}>
        <div
          ref={ref}
          className={cn(styles.tabs, orientation === 'vertical' && styles.vertical, className)}
          data-orientation={orientation}
          {...rest}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);

Tabs.displayName = 'Tabs';

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ children, className, onKeyDown, ...rest }, ref) => {
    const { variant, orientation, activation, onValueChange } = useTabsContext();

    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        className={cn(styles.list, styles[variant], className)}
        onKeyDown={composeHandlers(onKeyDown, (event) => {
          const next = moveFocus(event, event.currentTarget, {
            selector: '[role="tab"]:not(:disabled)',
            orientation,
          });
          if (next && activation === 'automatic') onValueChange(next.dataset.value ?? '');
        })}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

TabsList.displayName = 'TabsList';

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, icon, children, className, onClick, ...rest }, ref) => {
    const { value: selectedValue, onValueChange, baseId } = useTabsContext();
    const isSelected = selectedValue === value;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${baseId}-tab-${value}`}
        aria-selected={isSelected}
        aria-controls={`${baseId}-panel-${value}`}
        // With nothing selected, every tab stays reachable
        tabIndex={isSelected || !selectedValue ? 0 : -1}
        data-value={value}
        className={cn(styles.trigger, isSelected && styles.triggerActive, className)}
        onClick={composeHandlers(onClick, () => onValueChange(value))}
        {...rest}
      >
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </button>
    );
  },
);

TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, keepMounted = true, children, className, ...rest }, ref) => {
    const { value: selectedValue, baseId } = useTabsContext();
    const isSelected = selectedValue === value;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${baseId}-panel-${value}`}
        aria-labelledby={`${baseId}-tab-${value}`}
        hidden={!isSelected}
        className={cn(styles.content, className)}
        tabIndex={0}
        {...rest}
      >
        {(isSelected || keepMounted) && children}
      </div>
    );
  },
);

TabsContent.displayName = 'TabsContent';

export type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps } from './Tabs.types';
