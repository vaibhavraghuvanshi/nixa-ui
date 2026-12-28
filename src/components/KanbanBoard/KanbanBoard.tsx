import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../utils/cn';
import { EMPTY } from '../../internal/empty';
import { useScrollFocus } from '../../internal/useScrollFocus';
import { useMergedRefs } from '../../utils/compose';
import type { KanbanBoardProps, KanbanCard, KanbanColumn } from './KanbanBoard.types';
import styles from './KanbanBoard.module.css';

interface Grab {
  cardId: string;
  from: string;
  to: string;
  by: 'pointer' | 'keyboard';
}

const text = (node: unknown, fallback: string) => (typeof node === 'string' ? node : fallback);

export const KanbanBoard = forwardRef<HTMLDivElement, KanbanBoardProps>(
  (
    {
      columns: columnsProp,
      onCardMove,
      renderCard,
      emptyMessage = 'Drop cards here',
      className,
      ...rest
    },
    ref,
  ) => {
    const columns = columnsProp ?? EMPTY;
    const helpId = useId();
    const boardRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(ref, boardRef);
    const [grab, setGrab] = useState<Grab | null>(null);
    const [announcement, setAnnouncement] = useState('');
    const movedId = useRef<string | null>(null);
    const canMove = Boolean(onCardMove);
    const scrollTabIndex = useScrollFocus(boardRef);

    // A moved card remounts in its new column, so put keyboard focus back on it
    useEffect(() => {
      if (!movedId.current) return;
      const cards = boardRef.current?.querySelectorAll<HTMLElement>('[data-card]') ?? [];
      Array.from(cards)
        .find((card) => card.dataset.card === movedId.current)
        ?.focus();
      movedId.current = null;
    }, [columns]);

    const drop = (state: Grab | null, to = state?.to) => {
      setGrab(null);
      if (!state || !to || to === state.from) return;
      if (state.by === 'keyboard') movedId.current = state.cardId;
      onCardMove?.(state.cardId, state.from, to);
    };

    const handleKeyDown = (
      event: KeyboardEvent<HTMLElement>,
      card: KanbanCard,
      column: KanbanColumn,
    ) => {
      if (!canMove || event.target !== event.currentTarget) return;
      const name = text(card.title, 'Card');
      const held = grab?.cardId === card.id ? grab : null;
      const titleOf = (id: string) =>
        text(columns.find((item) => item.id === id)?.title, 'the next column');

      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        if (!held) {
          setGrab({ cardId: card.id, from: column.id, to: column.id, by: 'keyboard' });
          setAnnouncement(
            `${name} picked up. Use the left and right arrow keys to choose a column.`,
          );
        } else {
          setAnnouncement(`${name} dropped in ${titleOf(held.to)}.`);
          drop(held);
        }
      } else if (event.key === 'Escape' && held) {
        event.preventDefault();
        setGrab(null);
        setAnnouncement(`Move cancelled. ${name} is still in ${titleOf(held.from)}.`);
      } else if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && held) {
        event.preventDefault();
        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
        const step = (event.key === 'ArrowRight') === rtl ? -1 : 1;
        const next = columns[columns.findIndex((item) => item.id === held.to) + step];
        if (!next) return;
        setGrab({ ...held, to: next.id });
        setAnnouncement(`Over ${titleOf(next.id)}.`);
      }
    };

    return (
      <div
        ref={mergedRef}
        className={cn(styles.board, className)}
        tabIndex={canMove ? undefined : scrollTabIndex}
        {...rest}
      >
        {columns.map((column) => {
          const isTarget = grab !== null && grab.to === column.id && grab.from !== column.id;
          return (
            <div
              key={column.id}
              className={cn(styles.column, isTarget && styles.columnTarget)}
              onDragOver={(event) => {
                if (!grab) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
                if (grab.to !== column.id) setGrab({ ...grab, to: column.id });
              }}
              onDrop={(event) => {
                event.preventDefault();
                drop(grab, column.id);
              }}
            >
              <div className={styles.columnHeader}>
                <h3 className={styles.columnTitle}>{column.title}</h3>
                <span className={styles.count}>{column.cards.length}</span>
              </div>
              <div className={styles.cardList}>
                {column.cards.map((card) => (
                  <article
                    key={card.id}
                    data-card={card.id}
                    className={cn(
                      styles.card,
                      canMove && styles.cardMovable,
                      grab?.cardId === card.id && styles.cardHeld,
                    )}
                    draggable={canMove}
                    tabIndex={canMove ? 0 : undefined}
                    aria-describedby={canMove ? helpId : undefined}
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = 'move';
                      event.dataTransfer.setData('text/plain', card.id);
                      setGrab({
                        cardId: card.id,
                        from: column.id,
                        to: column.id,
                        by: 'pointer',
                      });
                    }}
                    onDragEnd={() => setGrab(null)}
                    onBlur={() => grab?.by === 'keyboard' && setGrab(null)}
                    onKeyDown={(event) => handleKeyDown(event, card, column)}
                  >
                    {renderCard ? (
                      renderCard(card, column)
                    ) : (
                      <>
                        <div className={styles.cardTitle}>{card.title}</div>
                        {card.description && (
                          <div className={styles.cardDescription}>{card.description}</div>
                        )}
                        {card.footer && <div className={styles.cardFooter}>{card.footer}</div>}
                      </>
                    )}
                  </article>
                ))}
                {column.cards.length === 0 && <div className={styles.empty}>{emptyMessage}</div>}
              </div>
            </div>
          );
        })}
        {canMove && (
          <>
            <span id={helpId} hidden>
              Press Space to pick up, arrow keys to choose a column, Space to drop, Escape to
              cancel.
            </span>
            <span className={styles.srOnly} role="status">
              {announcement}
            </span>
          </>
        )}
      </div>
    );
  },
);

KanbanBoard.displayName = 'KanbanBoard';

export type { KanbanBoardProps, KanbanColumn, KanbanCard } from './KanbanBoard.types';
