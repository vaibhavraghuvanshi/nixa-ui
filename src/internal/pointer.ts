import type { PointerEvent } from 'react';

const frames = new WeakMap<HTMLElement, number>();

function schedule(element: HTMLElement, update: () => void) {
  cancelAnimationFrame(frames.get(element) ?? 0);
  frames.set(element, requestAnimationFrame(update));
}

/**
 * Writes where the pointer is, from 0 to 1, to `--nixa-pointer-x` and
 * `--nixa-pointer-y` on the element, so CSS can follow it without a render.
 * Touch is left out, because there the pointer is scrolling the page.
 */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return;
  const { currentTarget: element, clientX, clientY } = event;
  schedule(element, () => {
    const box = element.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const share = (value: number) => String(Math.min(1, Math.max(0, value)).toFixed(3));
    element.style.setProperty('--nixa-pointer-x', share((clientX - box.left) / box.width));
    element.style.setProperty('--nixa-pointer-y', share((clientY - box.top) / box.height));
    element.dataset.pointer = 'over';
  });
}

export function releasePointer(event: PointerEvent<HTMLElement>) {
  const { currentTarget: element } = event;
  schedule(element, () => {
    // The position stays, so what fades out does so where it was
    delete element.dataset.pointer;
  });
}
