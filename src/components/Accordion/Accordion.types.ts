import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export type AccordionType = 'single' | 'multiple';

export type AccordionVariant = 'separated' | 'joined' | 'plain';

export type AccordionContextValue = {
  type: AccordionType;
  openItems: string[];
  toggleItem: (value: string) => void;
};

export type AccordionProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
  /** Let one item open at a time, or several. */
  type?: AccordionType;
  /** Separate cards, one card with dividers, or dividers only. */
  variant?: AccordionVariant;
  /** Controlled open section, or sections when `type` is `multiple`. */
  value?: string | string[];
  /** Sections open at first when uncontrolled. */
  defaultValue?: string | string[];
  /** Called when a section opens or closes. */
  onValueChange?: (value: string | string[]) => void;
  className?: string;
  children?: ReactNode;
};

export type AccordionItemProps = HTMLAttributes<HTMLDivElement> & {
  /** Identifies the section. Must be unique in the accordion. */
  value: string;
  /** Prevents the section from opening or closing. */
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
};

export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Heading level the trigger sits in, so the page outline stays right. */
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  className?: string;
  children?: ReactNode;
};

export type AccordionContentProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  children?: ReactNode;
};

export type AccordionItemContextValue = {
  value: string;
  disabled: boolean;
  isOpen: boolean;
  id: string;
};
