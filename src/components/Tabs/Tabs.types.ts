import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export type TabsVariant = 'underline' | 'segmented' | 'pills';

export interface TabsContextValue {
  variant: TabsVariant;
  orientation: 'horizontal' | 'vertical';
  activation: 'automatic' | 'manual';
  value: string;
  onValueChange: (value: string) => void;
  baseId: string;
}

export interface TabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'defaultValue'
> {
  /** Controlled active tab value. */
  value?: string;
  /** Uncontrolled initial tab value. */
  defaultValue?: string;
  /** Called when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Look of the tab list. */
  variant?: TabsVariant;
  /** Direction of the tab list. */
  orientation?: 'horizontal' | 'vertical';
  /**
   * `automatic` shows a panel as soon as arrow keys reach its tab. Use `manual`
   * when showing a panel is slow; Enter or Space then selects.
   */
  activation?: 'automatic' | 'manual';
  children?: ReactNode;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface TabsTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Matches the `TabsContent` to show. */
  value: string;
  /** Icon before the label. */
  icon?: ReactNode;
  children?: ReactNode;
}

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Matches the `TabsTrigger` that shows this panel. */
  value: string;
  /** Keep the children mounted while hidden. Defaults to true, so forms keep their input. */
  keepMounted?: boolean;
  children?: ReactNode;
}
