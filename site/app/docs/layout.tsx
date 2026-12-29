import type { ReactNode } from 'react';
import { DocsShell } from '../../components/DocsShell';
import { navigation } from '../../lib/navigation';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell sections={navigation}>{children}</DocsShell>;
}
