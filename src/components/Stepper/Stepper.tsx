import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { AlertCircleIcon, CheckIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import styles from './Stepper.module.css';

export interface StepperStep {
  title: ReactNode;
  description?: ReactNode;
  /** Replaces the number. */
  icon?: ReactNode;
  /** Something in this step needs fixing. */
  error?: boolean;
  /** Can't be visited, even when `onStepClick` is set. */
  disabled?: boolean;
}

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  /** Steps in order. */
  steps: StepperStep[];
  /** Index of the current step. Pass `steps.length` when all are done. */
  activeStep: number;
  /** Makes steps clickable. */
  onStepClick?: (index: number) => void;
  /** Horizontal steppers turn vertical when there isn't room. */
  orientation?: 'horizontal' | 'vertical';
}

/** Progress through an ordered task. */
export const Stepper = forwardRef<HTMLOListElement, StepperProps>(
  ({ steps, activeStep, onStepClick, orientation = 'horizontal', className, ...rest }, ref) => (
    <div className={styles.container}>
      <ol ref={ref} className={cn(styles.stepper, styles[orientation], className)} {...rest}>
        {steps.map((step, index) => {
          const state = index < activeStep ? 'done' : index === activeStep ? 'current' : 'upcoming';
          const status = step.error ? 'Needs attention' : state === 'done' ? 'Completed' : null;
          const content = (
            <>
              <span className={styles.marker} aria-hidden="true">
                {step.error ? (
                  <AlertCircleIcon />
                ) : state === 'done' ? (
                  <CheckIcon />
                ) : (
                  (step.icon ?? index + 1)
                )}
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{step.title}</span>
                {step.description && <span className={styles.description}>{step.description}</span>}
                {status && <span className={styles.srOnly}>{status}</span>}
              </span>
            </>
          );
          return (
            <li
              key={index}
              className={styles.step}
              data-state={state}
              data-error={step.error || undefined}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              {onStepClick ? (
                <button
                  type="button"
                  className={cn(styles.body, styles.button)}
                  disabled={step.disabled}
                  onClick={() => onStepClick(index)}
                >
                  {content}
                </button>
              ) : (
                <div className={styles.body}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  ),
);

Stepper.displayName = 'Stepper';
