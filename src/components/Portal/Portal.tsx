import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { PortalProps } from './Portal.types';
import styles from './Portal.module.css';

export function Portal({ children, container }: PortalProps): ReactNode {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  // After mount, so server and first client render agree
  useEffect(() => {
    setTarget(container ?? document.body);
  }, [container]);

  return target ? createPortal(<div className={styles.root}>{children}</div>, target) : null;
}

export type { PortalProps } from './Portal.types';
