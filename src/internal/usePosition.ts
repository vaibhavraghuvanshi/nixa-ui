import type { RefObject } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Placement = Side | `${Side}-start` | `${Side}-end`;

export interface UsePositionOptions {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  floatingRef: RefObject<HTMLElement | null>;
  placement?: Placement;
  /** Gap between anchor and content, in px. */
  offset?: number;
  /** Make the content at least as wide as the anchor. */
  matchWidth?: boolean;
}

const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
const EDGE = 8;

interface Box {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

/** Pure placement maths, separate from the DOM so it can be tested. */
export function computePosition(
  anchor: Box,
  size: { width: number; height: number },
  viewport: { width: number; height: number },
  placement: Placement,
  offset: number,
  rtl = false,
) {
  const [preferred, align = 'center'] = placement.split('-') as [Side, 'start' | 'end' | undefined];
  const room: Record<Side, number> = {
    top: anchor.top - offset - EDGE,
    bottom: viewport.height - anchor.bottom - offset - EDGE,
    left: anchor.left - offset - EDGE,
    right: viewport.width - anchor.right - offset - EDGE,
  };
  const vertical = preferred === 'top' || preferred === 'bottom';
  const needed = vertical ? size.height : size.width;
  const flip = needed > room[preferred] && room[OPPOSITE[preferred]] > room[preferred];
  const side = flip ? OPPOSITE[preferred] : preferred;

  const clamp = (value: number, length: number, limit: number) =>
    Math.max(EDGE, Math.min(value, limit - length - EDGE));

  let top: number;
  let left: number;
  if (vertical) {
    top = side === 'top' ? anchor.top - offset - size.height : anchor.bottom + offset;
    const toStart = align === (rtl ? 'end' : 'start');
    left =
      align === 'center'
        ? anchor.left + (anchor.width - size.width) / 2
        : toStart
          ? anchor.left
          : anchor.right - size.width;
    left = clamp(left, size.width, viewport.width);
  } else {
    left = side === 'left' ? anchor.left - offset - size.width : anchor.right + offset;
    top =
      align === 'center'
        ? anchor.top + (anchor.height - size.height) / 2
        : align === 'start'
          ? anchor.top
          : anchor.bottom - size.height;
    top = clamp(top, size.height, viewport.height);
  }

  return { top, left, side, available: Math.max(room[side], 96) };
}

/**
 * Pins floating content to an anchor: flips when there isn't room, shifts to
 * stay on screen, follows scrolling and resizing. Writes straight to the node,
 * so repositioning never re-renders. The content must be `position: fixed`.
 */
export function usePosition({
  open,
  anchorRef,
  floatingRef,
  placement = 'bottom-start',
  offset = 6,
  matchWidth = false,
}: UsePositionOptions) {
  useIsomorphicLayoutEffect(() => {
    const anchor = anchorRef.current;
    const floating = floatingRef.current;
    if (!open || !anchor || !floating) return;

    const update = () => {
      const rect = anchor.getBoundingClientRect();
      if (matchWidth) floating.style.minWidth = `${rect.width}px`;
      floating.style.removeProperty('--nixa-available-height');
      const viewport = {
        width: document.documentElement.clientWidth,
        height: window.innerHeight,
      };
      const next = computePosition(
        rect,
        { width: floating.offsetWidth, height: floating.offsetHeight },
        viewport,
        placement,
        offset,
        getComputedStyle(anchor).direction === 'rtl',
      );
      const vertical = next.side === 'top' || next.side === 'bottom';
      floating.dataset.side = next.side;
      if (vertical) {
        floating.style.setProperty('--nixa-available-height', `${next.available}px`);
      }
      // Capping the height can shrink the content, which moves a top-side popover
      const top = next.side === 'top' ? rect.top - offset - floating.offsetHeight : next.top;
      floating.style.top = `${Math.round(top)}px`;
      floating.style.left = `${Math.round(next.left)}px`;
    };

    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    observer?.observe(anchor);
    observer?.observe(floating);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      observer?.disconnect();
    };
  }, [open, anchorRef, floatingRef, placement, offset, matchWidth]);
}
