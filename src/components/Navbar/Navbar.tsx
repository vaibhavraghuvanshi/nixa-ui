import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { NavbarProps } from './Navbar.types';
import styles from './Navbar.module.css';

export const Navbar = forwardRef<HTMLElement, NavbarProps>(
  (
    {
      brand,
      children,
      sticky = false,
      bordered = false,
      navLabel = 'Main',
      actions,
      className,
      ...rest
    },
    ref,
  ) => {
    return (
      <header
        ref={ref}
        className={cn(
          styles.navbar,
          sticky && styles.sticky,
          bordered && styles.bordered,
          className,
        )}
        {...rest}
      >
        {brand && <div className={styles.brand}>{brand}</div>}
        {children && (
          <nav className={styles.content} aria-label={navLabel}>
            {children}
          </nav>
        )}
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>
    );
  },
);

Navbar.displayName = 'Navbar';

export type { NavbarProps } from './Navbar.types';
