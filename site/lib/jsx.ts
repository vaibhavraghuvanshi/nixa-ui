const isText = (source: string) => /^(['"])(?:(?!\1)[^\\\n<>{}])*\1$/.test(source);

/**
 * Writes an element from the source text of its props. The generator uses it
 * for stories made of args, and the playground to keep its code up to date.
 */
export function elementSource(
  name: string,
  props: Record<string, string>,
  children?: string,
): string {
  const attributes = Object.entries(props).map(([key, source]) => {
    if (source === 'true') return key;
    // Quotes inside would need escaping, so leave those as expressions
    if (isText(source) && !source.slice(1, -1).includes('"'))
      return `${key}="${source.slice(1, -1)}"`;
    return `${key}={${source}}`;
  });
  const content =
    children === undefined
      ? undefined
      : isText(children)
        ? children.slice(1, -1)
        : children.startsWith('<')
          ? children
          : `{${children}}`;

  const oneLine = [name, ...attributes].join(' ');
  const close = content === undefined ? ' />' : `>${content}</${name}>`;
  if (oneLine.length + close.length < 80 && !(oneLine + close).includes('\n')) {
    return `<${oneLine}${close}`;
  }
  const block = attributes.map((attribute) => `\n  ${attribute}`).join('');
  return content === undefined
    ? `<${name}${block}\n/>`
    : `<${name}${block}${block ? '\n' : ''}>\n  ${content}\n</${name}>`;
}
