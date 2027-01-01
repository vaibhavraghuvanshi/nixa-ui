'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Drawer, IconButton, ThemeSwitcher } from '../../src';
import { NewBadge } from '../../src/docs/blocks/NewBadge';
import type { NavSection } from '../lib/navigation';
import { npmUrl, storybookHref } from '../lib/site';
import { Logo, MenuIcon } from './icons';
import { Search } from './Search';
import styles from './Shell.module.css';

function Navigation({ sections, onNavigate }: { sections: NavSection[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className={styles.nav}>
      {sections.map((section) => (
        <div key={section.title}>
          <h2 className={styles.navTitle}>{section.title}</h2>
          <ul className={styles.navList}>
            {section.items.map(({ title, href, isNew }) => (
              <li key={href}>
                {/* Over a hundred links: fetching ahead for all of them would cost more than it saves */}
                <Link
                  href={href}
                  prefetch={false}
                  className={styles.navLink}
                  aria-current={pathname === href ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  {title} {isNew && <NewBadge />}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsShell({ sections, children }: { sections: NavSection[]; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebar = useRef<HTMLElement>(null);

  useEffect(() => {
    // Bring the current page into view, without moving the page itself
    const current = sidebar.current?.querySelector<HTMLElement>('[aria-current]');
    if (current && sidebar.current) {
      sidebar.current.scrollTop = current.offsetTop - sidebar.current.clientHeight / 2;
    }
  }, []);

  return (
    <>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={styles.menuButton}>
          <IconButton variant="ghost" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <MenuIcon />
          </IconButton>
        </div>
        <Link href="/" className={styles.brand}>
          <Logo />
          Nixa UI
        </Link>
        <nav aria-label="Main" className={styles.mainLinks}>
          <Link href="/docs/">Docs</Link>
          <Link href="/docs/components/">Components</Link>
          <a href={storybookHref()}>Storybook</a>
          <a href={npmUrl}>npm</a>
        </nav>
        <div className={styles.tools}>
          <Search />
          <ThemeSwitcher aria-label="Dark theme" />
        </div>
      </header>
      <Drawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        side="left"
        size="sm"
        title="Nixa UI"
      >
        <Navigation sections={sections} onNavigate={() => setMenuOpen(false)} />
      </Drawer>
      <div className={styles.body}>
        <aside ref={sidebar} className={styles.sidebar}>
          <Navigation sections={sections} />
        </aside>
        {children}
      </div>
    </>
  );
}
