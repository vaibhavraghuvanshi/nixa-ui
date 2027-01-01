interface SegmenterLike {
  segment(text: string): Iterable<{ segment: string }>;
}
type SegmenterConstructor = new (
  locale?: string,
  options?: { granularity: 'grapheme' },
) => SegmenterLike;

/** Splits text into the characters people see, so emoji and accents stay whole. */
export function graphemes(text: string): string[] {
  const { Segmenter } = Intl as unknown as { Segmenter?: SegmenterConstructor };
  if (!Segmenter) return Array.from(text);
  return Array.from(
    new Segmenter(undefined, { granularity: 'grapheme' }).segment(text),
    (part) => part.segment,
  );
}
