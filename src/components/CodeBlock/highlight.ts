export type TokenKind = 'comment' | 'string' | 'keyword' | 'tag' | 'number' | 'plain';

export interface CodeToken {
  kind: TokenKind;
  text: string;
}

const KEYWORDS =
  'as|async|await|break|case|catch|class|const|continue|default|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|interface|let|new|null|of|return|switch|this|throw|true|try|type|typeof|undefined|var|void|while';

/*
 * Each pattern reads the text once, whatever it contains: comments may run to
 * the end, and escapes outside strings are skipped, so nothing is rescanned.
 * No lookbehind either; Safari before 16.4 can't parse a file that has one.
 */
const SCRIPT = new RegExp(
  [
    '(?<plain>\\\\[\\s\\S]|:\\/\\/)',
    '(?<comment>\\/\\*[\\s\\S]*?(?:\\*\\/|$)|\\/\\/[^\\n]*|<!--[\\s\\S]*?(?:-->|$))',
    '(?<string>"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\[\\s\\S]|[^`\\\\])*`)',
    '(?<tag><\\/?[A-Za-z][\\w.]*|\\/?>)',
    `(?<keyword>\\b(?:${KEYWORDS})\\b)`,
    '(?<number>\\b\\d[\\w.]*)',
  ].join('|'),
  'g',
);

const CSS =
  /(?<comment>\/\*[\s\S]*?(?:\*\/|$))|(?<string>"[^"\n]*"|'[^'\n]*')|(?<keyword>--[\w-]+|@[\w-]+)|(?<number>#[\da-fA-F]{3,8}\b|\b\d[\w.%]*)/g;

// `plain` takes whole words, so only a # that starts one is a comment
const SHELL =
  /(?<comment>#[^\n]*)|(?<string>"[^"\n]*"|'[^'\n]*')|(?<keyword>^(?:npm|npx|pnpm|yarn|bun|git)\b)|(?<plain>[^\s"'#][^\s"']*)/gm;

const grammars: Record<string, RegExp> = { css: CSS, bash: SHELL, sh: SHELL, shell: SHELL };

/** Small tokenizer for snippets: enough colour to scan by, not a real parser. */
export function highlight(code: string, language: string): CodeToken[] {
  if (language === 'text') return [{ kind: 'plain', text: code }];
  const tokens: CodeToken[] = [];
  const add = (kind: TokenKind, text: string) => {
    const last = tokens[tokens.length - 1];
    if (kind === 'plain' && last?.kind === 'plain') last.text += text;
    else tokens.push({ kind, text });
  };
  let end = 0;
  for (const match of code.matchAll(grammars[language] ?? SCRIPT)) {
    if (match.index > end) add('plain', code.slice(end, match.index));
    const kind = Object.keys(match.groups ?? {}).find((key) => match.groups?.[key] !== undefined);
    add((kind ?? 'plain') as TokenKind, match[0]);
    end = match.index + match[0].length;
  }
  if (end < code.length) add('plain', code.slice(end));
  return tokens;
}
