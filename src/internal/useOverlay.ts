import { useEffect, type RefObject } from 'react';
import { useEvent } from './useEvent';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[contenteditable="true"]',
  '[tabindex]',
].join(',');

export function getFocusable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
    if (el.tabIndex < 0 || el.closest('[inert],[hidden]')) return false;
    const style = getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

interface Layer {
  modal: boolean;
  /** Is this node inside the layer (or the trigger that owns it)? */
  contains: (node: Node) => boolean;
  root: () => HTMLElement | null;
  onEscape: (event: KeyboardEvent) => void;
  onOutside: (event: Event) => void;
}

/** Open layers, bottom to top. Only the topmost reacts to Escape and outside clicks. */
const layers: Layer[] = [];

function onDocumentKeyDown(event: KeyboardEvent) {
  const top = layers[layers.length - 1];
  if (!top) return;
  if (event.key === 'Escape') {
    if (!event.defaultPrevented) top.onEscape(event);
    return;
  }
  if (event.key !== 'Tab' || !top.modal) return;

  const root = top.root();
  if (!root) return;
  const items = getFocusable(root);
  const active = document.activeElement;
  if (items.length === 0) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey ? active === first || active === root : active === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  } else if (!root.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

function onDocumentPointerDown(event: Event) {
  const top = layers[layers.length - 1];
  if (top && !top.contains(event.target as Node)) top.onOutside(event);
}

let movingFocus = false;

function onDocumentFocusIn(event: FocusEvent) {
  // Another library's trap may pull focus back at once; don't fight it forever
  if (movingFocus) return;
  const top = layers[layers.length - 1];
  const root = top?.modal ? top.root() : null;
  if (!root || root.contains(event.target as Node)) return;
  movingFocus = true;
  try {
    (getFocusable(root)[0] ?? root).focus();
  } finally {
    movingFocus = false;
  }
}

function addLayer(layer: Layer) {
  if (layers.length === 0) {
    document.addEventListener('keydown', onDocumentKeyDown);
    document.addEventListener('mousedown', onDocumentPointerDown);
    document.addEventListener('focusin', onDocumentFocusIn);
  }
  layers.push(layer);
  return () => {
    layers.splice(layers.indexOf(layer), 1);
    if (layers.length === 0) {
      document.removeEventListener('keydown', onDocumentKeyDown);
      document.removeEventListener('mousedown', onDocumentPointerDown);
      document.removeEventListener('focusin', onDocumentFocusIn);
    }
  };
}

let scrollLocks = 0;
let unlockScroll = () => {};

/** Locks page scroll without the content jumping by the scrollbar's width. */
export function lockScroll() {
  if (scrollLocks++ === 0) {
    const { body, documentElement } = document;
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    // jsdom has no layout (clientWidth 0), which would look like a huge scrollbar
    if (scrollbar > 0 && documentElement.clientWidth > 0) {
      const current = parseFloat(getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${current + scrollbar}px`;
    }
    unlockScroll = () => Object.assign(body.style, previous);
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--scrollLocks === 0) unlockScroll();
  };
}

export interface UseOverlayOptions {
  open: boolean;
  contentRef: RefObject<HTMLElement | null>;
  /** Clicks here don't count as "outside" (the trigger toggles itself). */
  triggerRef?: RefObject<HTMLElement | null>;
  onEscape?: (event: KeyboardEvent) => void;
  onOutside?: (event: Event) => void;
  /** Trap focus and lock scroll. */
  modal?: boolean;
  /** Move focus inside on open. A ref picks the target; `true` picks the first control. */
  initialFocus?: boolean | RefObject<HTMLElement | null>;
  /** Give focus back on close. */
  restoreFocus?: boolean;
}

/**
 * Behaviour shared by everything that floats above the page: layered Escape,
 * outside clicks, focus trap, focus restore, scroll lock.
 */
export function useOverlay({
  open,
  contentRef,
  triggerRef,
  onEscape,
  onOutside,
  modal = false,
  initialFocus = modal,
  restoreFocus = true,
}: UseOverlayOptions) {
  const handleEscape = useEvent(onEscape);
  const handleOutside = useEvent(onOutside);

  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    return addLayer({
      modal,
      root: () => contentRef.current,
      contains: (node) =>
        Boolean(contentRef.current?.contains(node) || triggerRef?.current?.contains(node)),
      onEscape: handleEscape,
      onOutside: handleOutside,
    });
  }, [open, modal, contentRef, triggerRef, handleEscape, handleOutside]);

  useIsomorphicLayoutEffect(() => {
    if (open && modal) return lockScroll();
  }, [open, modal]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = contentRef.current;

    if (initialFocus && root && !root.contains(document.activeElement)) {
      const target =
        (typeof initialFocus === 'object' ? initialFocus.current : null) ??
        root.querySelector<HTMLElement>('[data-autofocus]') ??
        getFocusable(root)[0] ??
        root;
      target.focus({ preventScroll: true });
    }

    return () => {
      if (!restoreFocus) return;
      const active = document.activeElement;
      // Leave focus alone if the user has already moved it somewhere else
      if (!active || active === document.body || root?.contains(active)) {
        previous?.focus?.({ preventScroll: true });
      }
    };
    // `initialFocus` is read once, when the overlay opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, contentRef, restoreFocus]);
}
