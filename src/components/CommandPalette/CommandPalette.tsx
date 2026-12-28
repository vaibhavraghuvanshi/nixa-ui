import { Fragment, forwardRef, useId, useMemo, useState, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { useHotkey } from '../../hooks/useHotkey';
import { BodyPortal } from '../../internal/BodyPortal';
import { EMPTY } from '../../internal/empty';
import { SearchIcon } from '../../internal/icons';
import { useOverlay } from '../../internal/useOverlay';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { Kbd } from '../Kbd';
import type { CommandItem, CommandPaletteProps } from './CommandPalette.types';
import styles from './CommandPalette.module.css';

/** Lower is better; null is no match. Every typed word has to appear somewhere. */
export function scoreCommand(item: CommandItem, query: string): number | null {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const label = item.label.toLowerCase();
  const rest = [item.group, ...(item.keywords ?? [])].join(' ').toLowerCase();
  let score = 0;
  for (const word of words) {
    if (label.startsWith(word)) score += 0;
    else if (label.includes(` ${word}`)) score += 1;
    else if (label.includes(word)) score += 2;
    else if (rest.includes(word)) score += 3;
    else return null;
  }
  return score;
}

/** Search everything the app can do. Opens with Ctrl+K, or Command+K on a Mac. */
export const CommandPalette = forwardRef<HTMLDivElement, CommandPaletteProps>(
  (
    {
      items,
      open: openProp,
      onOpenChange,
      hotkey = 'mod+k',
      placeholder = 'Type a command or search',
      label = 'Command palette',
      emptyMessage = 'No results',
      footer,
      className,
    },
    ref,
  ) => {
    const [open, setOpen] = useControllableState({
      value: openProp,
      defaultValue: false,
      onChange: onOpenChange,
    });
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const presence = usePresence<HTMLDivElement>(open);
    const mergedRef = useMergedRefs(ref, presence.ref);
    const listId = useId();
    const optionId = (index: number) => `${listId}-${index}`;

    // Start fresh each time it opens
    const [wasOpen, setWasOpen] = useState(open);
    if (open !== wasOpen) {
      setWasOpen(open);
      if (open) {
        setQuery('');
        setActiveIndex(0);
      }
    }

    useHotkey(
      hotkey ?? '',
      (event) => {
        event.preventDefault();
        setOpen(!open);
      },
      { enabled: hotkey !== null },
    );
    useOverlay({
      open,
      contentRef: presence.ref,
      modal: true,
      onEscape: (event) => {
        event.preventDefault();
        setOpen(false);
      },
      onOutside: () => setOpen(false),
    });

    // Best matches first, with each group kept together where its best match lands
    const results = useMemo(() => {
      const scored = (items ?? EMPTY)
        .map((item) => ({ item, score: scoreCommand(item, query) }))
        .filter((entry): entry is { item: CommandItem; score: number } => entry.score !== null);
      if (query.trim()) scored.sort((a, b) => a.score - b.score);
      const groups = new Map<string | undefined, CommandItem[]>();
      for (const { item } of scored) {
        const group = groups.get(item.group);
        if (group) group.push(item);
        else groups.set(item.group, [item]);
      }
      return [...groups.values()].flat();
    }, [items, query]);
    const enabled = results.flatMap((item, index) => (item.disabled ? [] : [index]));
    const active = enabled.includes(activeIndex) ? activeIndex : (enabled[0] ?? -1);

    const run = (item: CommandItem | undefined) => {
      if (!item || item.disabled) return;
      setOpen(false);
      item.onSelect();
    };

    const activate = (index: number | undefined) => {
      if (index === undefined) return;
      setActiveIndex(index);
      document.getElementById(optionId(index))?.scrollIntoView?.({ block: 'nearest' });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const at = enabled.indexOf(active);
      if (event.key === 'ArrowDown') activate(enabled[(at + 1) % enabled.length]);
      else if (event.key === 'ArrowUp')
        activate(enabled[(at - 1 + enabled.length) % enabled.length]);
      else if (event.key === 'Enter' && !event.nativeEvent.isComposing) run(results[active]);
      else return;
      event.preventDefault();
    };

    if (!presence.present) return null;

    return (
      <BodyPortal>
        <div className={styles.overlay} data-state={presence.state}>
          <div
            ref={mergedRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            className={cn(styles.palette, className)}
            data-state={presence.state}
          >
            <div className={styles.search}>
              <SearchIcon size={18} className={styles.searchIcon} />
              <input
                className={styles.input}
                type="text"
                role="combobox"
                aria-label={placeholder}
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={active >= 0 ? optionId(active) : undefined}
                autoComplete="off"
                spellCheck={false}
                placeholder={placeholder}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
              />
              <Kbd size="sm">Esc</Kbd>
            </div>
            <div id={listId} role="listbox" aria-label={label} className={styles.list}>
              {results.map((item, index) => (
                <Fragment key={item.id}>
                  {item.group && item.group !== results[index - 1]?.group && (
                    <div className={styles.group} role="presentation">
                      {item.group}
                    </div>
                  )}
                  <div
                    id={optionId(index)}
                    role="option"
                    aria-selected={index === active}
                    aria-disabled={item.disabled || undefined}
                    className={cn(styles.item, index === active && styles.itemActive)}
                    onMouseMove={() => !item.disabled && setActiveIndex(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => run(item)}
                  >
                    {item.icon && (
                      <span className={styles.icon} aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span className={styles.text}>
                      <span className={styles.label}>{item.label}</span>
                      {item.description && (
                        <span className={styles.description}>{item.description}</span>
                      )}
                    </span>
                    {item.shortcut && (
                      <span className={styles.shortcut} aria-hidden="true">
                        {item.shortcut.map((key) => (
                          <Kbd key={key} size="sm">
                            {key}
                          </Kbd>
                        ))}
                      </span>
                    )}
                  </div>
                </Fragment>
              ))}
            </div>
            <div role="status" className={results.length === 0 ? styles.empty : styles.srOnly}>
              {results.length === 0 ? emptyMessage : `${results.length} results`}
            </div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </div>
        </div>
      </BodyPortal>
    );
  },
);

CommandPalette.displayName = 'CommandPalette';

export type { CommandPaletteProps, CommandItem } from './CommandPalette.types';
