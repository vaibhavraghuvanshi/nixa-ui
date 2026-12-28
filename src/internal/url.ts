/**
 * Drops URLs that would run code when followed. Browsers ignore control
 * characters and spaces around and inside a scheme, so the check does too.
 */
export function safeHref<T extends string | undefined>(href: T): T | undefined {
  if (typeof href !== 'string') return href;
  return /^(?:javascript|vbscript):/i.test(href.replace(/[^!-\uffff]/g, '')) ? undefined : href;
}

/** A page opened in a new tab must not be able to reach back into this one. */
export function safeRel(target: string | undefined, rel: string | undefined): string | undefined {
  if (target?.toLowerCase() !== '_blank') return rel;
  const given = rel?.split(/\s+/).filter(Boolean) ?? [];
  return [...new Set([...given, 'noopener', 'noreferrer'])].join(' ');
}
