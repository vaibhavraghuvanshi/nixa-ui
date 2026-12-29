'use client';

import dynamic from 'next/dynamic';
import { useState, useSyncExternalStore } from 'react';
import { Kbd, useHotkey } from '../../src';
import { SearchIcon } from '../../src/internal/icons';
import styles from './Shell.module.css';

const SearchPalette = dynamic(() => import('./SearchPalette'), { ssr: false });

const never = () => () => {};
/** Which key to show. The server can't know, so it says Ctrl until the page loads. */
export const useIsMac = () =>
  useSyncExternalStore(
    never,
    () => /mac|iphone|ipad/i.test(navigator.userAgent),
    () => false,
  );

export function Search() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const isMac = useIsMac();
  const change = (next: boolean) => {
    if (next) setUsed(true);
    setOpen(next);
  };
  useHotkey('mod+k', (event) => {
    event.preventDefault();
    change(!open);
  });

  return (
    <>
      <button type="button" className={styles.search} onClick={() => change(true)}>
        <SearchIcon />
        <span className={styles.searchText}>Search the docs</span>
        <span className={styles.searchKey}>
          <Kbd size="sm">{isMac ? '⌘' : 'Ctrl'} K</Kbd>
        </span>
      </button>
      {used && <SearchPalette open={open} onOpenChange={change} />}
    </>
  );
}
