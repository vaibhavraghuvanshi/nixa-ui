import { describe, expect, it } from 'vitest';
import { computePosition } from './usePosition';

const box = (left: number, top: number, width = 100, height = 40) => ({
  left,
  top,
  width,
  height,
  right: left + width,
  bottom: top + height,
});
const viewport = { width: 800, height: 600 };
const size = { width: 200, height: 150 };

describe('computePosition', () => {
  it('places below, aligned to the start', () => {
    expect(computePosition(box(100, 100), size, viewport, 'bottom-start', 6)).toMatchObject({
      side: 'bottom',
      top: 146,
      left: 100,
    });
  });

  it('flips when there is more room on the other side', () => {
    expect(computePosition(box(100, 540), size, viewport, 'bottom', 6).side).toBe('top');
  });

  it('shifts to stay on screen', () => {
    expect(computePosition(box(0, 100), size, viewport, 'bottom', 6).left).toBe(8);
    expect(computePosition(box(700, 100), size, viewport, 'bottom-start', 6).left).toBe(592);
  });

  it('swaps start and end in right-to-left', () => {
    expect(computePosition(box(300, 100), size, viewport, 'bottom-start', 6, true).left).toBe(200);
  });
});
