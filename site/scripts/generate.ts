/**
 * Turns the Storybook stories into the website's documentation:
 *
 *   .generated/docs/<Name>.json   code samples, props and CSS variables
 *   .generated/previews.ts        loads each story file on its own
 *
 * The stories stay the only place examples are written. Run with `--check` to
 * also typecheck every sample against the library's public exports.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { format } from 'prettier';
import { withCompilerOptions, type PropItem } from 'react-docgen-typescript';
import ts from 'typescript';
import { components } from '../../src/docs/catalog.ts';
import { elementSource } from '../lib/jsx.ts';
import type { Control, DocEntry, Example, Playground, PropTable } from '../lib/types.ts';

const root = path.resolve(import.meta.dirname, '../..');
const out = path.resolve(import.meta.dirname, '../.generated');
const at = (...parts: string[]) => path.join(root, ...parts);
const packageName = 'nixa-ui';
const problems: string[] = [];

const parse = (file: string) =>
  ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );

const propertyName = (node: ts.ObjectLiteralElementLike) =>
  node.name && (ts.isIdentifier(node.name) || ts.isStringLiteral(node.name))
    ? node.name.text
    : undefined;

function property(object: ts.Expression | undefined, ...keys: string[]): ts.Expression | undefined {
  let current = object;
  for (const key of keys) {
    if (!current || !ts.isObjectLiteralExpression(current)) return undefined;
    const found = current.properties.find((item) => propertyName(item) === key);
    current = found && ts.isPropertyAssignment(found) ? found.initializer : undefined;
  }
  return current;
}

const text = (node: ts.Expression | undefined) =>
  node && ts.isStringLiteralLike(node) ? node.text : undefined;

// ── Public exports ─────────────────────────────────────────────────────────
const exported = new Set<string>();
for (const statement of parse(at('src/index.ts')).statements) {
  if (!ts.isExportDeclaration(statement) || !statement.exportClause) continue;
  if (ts.isNamedExports(statement.exportClause)) {
    for (const { name } of statement.exportClause.elements) exported.add(name.text);
  }
}

// ── Icons ──────────────────────────────────────────────────────────────────
/** The stories use icons the package keeps private, so samples carry their own copy. */
const icons = new Map<string, string>();
for (const file of ['src/internal/icons.tsx', 'src/docs/icons.tsx']) {
  const source = parse(at(file));
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const { name, initializer } of statement.declarationList.declarations) {
      if (!initializer || !ts.isCallExpression(initializer)) continue;
      const shape = initializer.arguments[1];
      if (!shape || initializer.expression.getText() !== 'icon') continue;
      const body = ts.isStringLiteral(shape)
        ? `<path d="${shape.text}" />`
        : ts.isJsxFragment(shape)
          ? shape.children.map((child) => child.getText()).join('')
          : shape.getText();
      icons.set(
        name.getText(),
        `const ${name.getText()} = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    ${body}
  </svg>
);`,
      );
    }
  }
}

// ── Code samples ───────────────────────────────────────────────────────────
/** Names a piece of code refers to, leaving out property names and attributes. */
function references(node: ts.Node, found = new Set<string>()): Set<string> {
  if (ts.isIdentifier(node)) {
    const { parent } = node;
    const isLabel =
      (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
      (ts.isPropertyAssignment(parent) && parent.name === node) ||
      (ts.isPropertySignature(parent) && parent.name === node) ||
      ts.isJsxAttribute(parent);
    if (!isLabel) found.add(node.text);
  }
  node.forEachChild((child) => {
    references(child, found);
  });
  return found;
}

interface StoryFile {
  source: ts.SourceFile;
  meta: ts.Expression;
  /** Where each imported name comes from. */
  imports: Map<string, { from: string; isType: boolean }>;
  /** Helpers written in the file, which samples bring along. */
  helpers: Map<string, ts.Statement>;
  stories: Map<string, { story: ts.Expression; statement: ts.Statement }>;
}

function readStoryFile(file: string): StoryFile {
  const source = parse(file);
  const imports: StoryFile['imports'] = new Map();
  const helpers: StoryFile['helpers'] = new Map();
  const stories: StoryFile['stories'] = new Map();
  let meta: ts.Expression | undefined;

  for (const statement of source.statements) {
    if (ts.isImportDeclaration(statement)) {
      const from = (statement.moduleSpecifier as ts.StringLiteral).text;
      const bindings = statement.importClause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings)) {
        for (const item of bindings.elements) {
          const isType =
            item.isTypeOnly || statement.importClause?.phaseModifier === ts.SyntaxKind.TypeKeyword;
          imports.set(item.name.text, { from, isType });
        }
      }
    } else if (ts.isVariableStatement(statement)) {
      const isExport = statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
      for (const { name, initializer } of statement.declarationList.declarations) {
        if (!ts.isIdentifier(name) || !initializer) continue;
        if (name.text === 'meta') meta = initializer;
        else if (isExport) stories.set(name.text, { story: initializer, statement });
        else helpers.set(name.text, statement);
      }
    } else if (
      (ts.isFunctionDeclaration(statement) ||
        ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement)) &&
      statement.name &&
      statement.name.text !== 'Story'
    ) {
      helpers.set(statement.name.text, statement);
    }
  }
  if (!meta) throw new Error(`${file} has no meta`);
  return { source, meta, imports, helpers, stories };
}

/** Adds the imports and helpers a snippet needs, so it runs when pasted. */
async function completeSample(file: StoryFile, needs: Set<string>, body: string) {
  const library = new Set<string>();
  const react = new Set<string>();
  const extras: string[] = [];
  const seen = new Set<string>();
  const used = new Set<ts.Statement>();

  const visit = (name: string) => {
    if (seen.has(name)) return;
    seen.add(name);
    const helper = file.helpers.get(name);
    if (helper) {
      references(helper).forEach(visit);
      used.add(helper);
      return;
    }
    const origin = file.imports.get(name);
    if (!origin) return;
    const specifier = origin.isType ? `type ${name}` : name;
    if (origin.from === 'react') react.add(specifier);
    else if (exported.has(name)) library.add(specifier);
    else if (icons.has(name)) extras.push(icons.get(name)!);
    else problems.push(`${file.source.fileName}: ${name} is not exported by ${packageName}`);
  };
  needs.forEach(visit);

  const importLine = (names: Set<string>, from: string) =>
    names.size ? `import { ${[...names].sort().join(', ')} } from '${from}';\n` : '';
  const helperCode = file.source.statements
    .filter((statement) => used.has(statement))
    .map((statement) => statement.getText());

  return prettify(
    [
      importLine(react, 'react') + importLine(library, packageName),
      ...extras,
      ...helperCode,
      body,
    ].join('\n\n'),
  );
}

const prettify = async (code: string) =>
  (await format(code, { parser: 'typescript', singleQuote: true, printWidth: 80 })).trimEnd();

interface Args {
  props: Record<string, string>;
  children?: string;
  needs: Set<string>;
}

function readArgs(...sources: Array<ts.Expression | undefined>): Args {
  const all: Record<string, string> = {};
  const needs = new Set<string>();
  for (const args of sources) {
    if (!args || !ts.isObjectLiteralExpression(args)) continue;
    for (const item of args.properties) {
      const name = propertyName(item);
      if (!name) continue;
      if (ts.isPropertyAssignment(item)) {
        all[name] = item.initializer.getText();
        references(item.initializer, needs);
      } else if (ts.isShorthandPropertyAssignment(item)) {
        all[name] = name;
        needs.add(name);
      }
    }
  }
  const { children, ...props } = all;
  return { props, children, needs };
}

async function sampleFor(file: StoryFile, story: ts.Expression): Promise<string> {
  const component = property(file.meta, 'component')?.getText();
  const render = property(story, 'render') ?? property(file.meta, 'render');
  const args = readArgs(property(file.meta, 'args'), property(story, 'args'));
  const wrap = (jsx: string) => `export function Example() {\n  return (${jsx});\n}`;

  if (!render) {
    if (!component) throw new Error(`${file.source.fileName}: no component and no render`);
    return completeSample(
      file,
      new Set([component, ...args.needs]),
      wrap(elementSource(component, args.props, args.children)),
    );
  }
  if (!ts.isArrowFunction(render) && !ts.isFunctionExpression(render)) {
    throw new Error(`${file.source.fileName}: render must be a function`);
  }
  let body = ts.isBlock(render.body)
    ? `export function Example() ${render.body.getText()}`
    : wrap(render.body.getText());
  const parameter = render.parameters[0]?.name.getText();
  if (parameter) {
    // `<Card {...args}>` becomes the props themselves
    const spread = elementSource('x', args.props).replace(/^<x|\/>$/g, '');
    body = body.replace(`{...${parameter}}`, spread);
    if (new RegExp(`\\b${parameter}\\b`).test(body)) {
      problems.push(`${file.source.fileName}: only {...${parameter}} can be turned into a sample`);
    }
  }
  return completeSample(file, new Set([...references(render.body), ...args.needs]), body);
}

// ── Props ──────────────────────────────────────────────────────────────────
const elementNames: Record<string, string> = {
  ButtonHTMLAttributes: 'button',
  InputHTMLAttributes: 'input',
  LabelHTMLAttributes: 'label',
  SelectHTMLAttributes: 'select',
  TableHTMLAttributes: 'table',
  TdHTMLAttributes: 'td',
  TextareaHTMLAttributes: 'textarea',
  ThHTMLAttributes: 'th',
  AnchorHTMLAttributes: 'a',
};
const librarySource = readdirSync(at('src/components'), { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.tsx?$/.test(file) && !/\.(stories|test)\./.test(file))
  .map((file) => readFileSync(at('src/components', file), 'utf8'))
  .join('\n');

/** The element whose attributes a component accepts, from what its props extend. */
function elementOf(name: string): string | undefined {
  const heritage = new RegExp(
    `(?:interface|type) ${name}Props\\b[^{]*?(?:extends|=)([^{;]*)[{;]`,
  ).exec(librarySource)?.[1];
  const attributes = /(\w*HTMLAttributes)</.exec(heritage ?? '')?.[1];
  if (attributes) return elementNames[attributes] ?? 'HTML';
  const parent = /\b([A-Z]\w+?)Props\b/.exec(heritage ?? '')?.[1];
  return parent && parent !== name ? elementOf(parent) : undefined;
}

const docgen = withCompilerOptions(
  {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
  },
  {
    // The same options as Storybook's props tables
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
    propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
  },
);

/** The compiler lists unions in its own order. This gives back the order they were written in. */
const unionOrder = new Map<string, string[]>();
const unionKey = (members: string[]) => [...members].sort().join('|');
function collectUnions(node: ts.Node) {
  if (ts.isUnionTypeNode(node)) {
    const members = node.types.map((type) => type.getText().replace(/^'(.*)'$/, '"$1"'));
    if (members.every((member) => /^["\d]/.test(member)))
      unionOrder.set(unionKey(members), members);
  }
  node.forEachChild(collectUnions);
}
for (const file of readdirSync(at('src'), { recursive: true, encoding: 'utf8' })) {
  if (/\.tsx?$/.test(file)) collectUnions(parse(at('src', file)));
}

const typeOf = ({ type }: PropItem) => {
  if (type.name !== 'enum' || !Array.isArray(type.value)) return type.name;
  const members = type.value.map(({ value }: { value: string }) => value);
  return (unionOrder.get(unionKey(members)) ?? members).join(' | ');
};

const componentFiles = (name: string) =>
  readdirSync(at('src/components', name))
    .filter((file) => file.endsWith('.tsx') && !/\.(stories|test)\.tsx$/.test(file))
    .map((file) => at('src/components', name, file));

const allDocs = docgen.parse(components.flatMap(({ name }) => componentFiles(name)));

function propTables(names: string[]): PropTable[] {
  return names.flatMap((name) => {
    const doc = allDocs.find((item) => item.displayName === name);
    if (!doc) {
      problems.push(`No props found for ${name}`);
      return [];
    }
    return {
      name,
      element: elementOf(name),
      props: Object.values(doc.props)
        // Every component forwards its ref, so listing it says nothing
        .filter((prop) => prop.name !== 'ref')
        .map((prop) => ({
          name: prop.name,
          type: typeOf(prop),
          required: prop.required,
          defaultValue:
            prop.defaultValue?.value === undefined ? undefined : String(prop.defaultValue.value),
          description:
            prop.description ||
            (prop.name === 'as' ? 'Element or component to render instead of the default.' : ''),
        }))
        .sort((a, b) => Number(b.required) - Number(a.required)),
    };
  });
}

// ── Playground ─────────────────────────────────────────────────────────────
/** Props that swap the element, or that only make sense with others beside them. */
const notControllable = new Set(['asChild', 'as', 'open', 'checked', 'defaultTheme', 'theme']);

function playgroundFor(file: StoryFile, story: ts.Expression, table?: PropTable) {
  if (property(story, 'render') || property(file.meta, 'render') || !table) return undefined;
  const args = readArgs(property(file.meta, 'args'), property(story, 'args'));
  // Values that point at code in the story file can't be rewritten in the browser
  const controls = table.props.flatMap((prop): Control[] => {
    if (notControllable.has(prop.name)) return [];
    const set = args.props[prop.name];
    if (prop.type === 'boolean') {
      if (set && set !== 'true' && set !== 'false') return [];
      return [{ name: prop.name, initial: (set ?? prop.defaultValue) === 'true' }];
    }
    const options = prop.type.split(' | ');
    if (options.length < 2 || !options.every((option) => /^"[^"]*"$/.test(option))) return [];
    return [
      {
        name: prop.name,
        options: options.map((option) => option.slice(1, -1)),
        initial: set?.slice(1, -1) ?? prop.defaultValue,
      },
    ];
  });
  controls.sort((a, b) => Number(Boolean(b.options)) - Number(Boolean(a.options)));
  if (controls.length === 0) return undefined;
  const playground: Playground = {
    controls: controls.slice(0, 8),
    props: args.props,
    children: args.children,
  };
  return playground;
}

// ── CSS variables ──────────────────────────────────────────────────────────
const cssIn = (folder: string) =>
  readdirSync(at(folder))
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(at(folder, file), 'utf8'))
    .join('\n');

function readCss(css: string) {
  const own = [...css.matchAll(/^\s*(--nixa-[\w-]+)\s*:/gm)].map(([, variable]) => variable);
  const themed = [...css.matchAll(/var\((--nixa-(?:color|radius|shadow)-[\w-]+)/g)].map(
    ([, variable]) => variable,
  );
  return {
    // The rest hold positions and theme colours the component sets for itself
    variables: [...new Set(own)].filter((variable) => !/-(color|space|float)-/.test(variable)),
    tokens: [...new Set(themed)],
  };
}

/** A wrapper such as `EmailInput` has no stylesheet, so look at what it is built from. */
function cssFor(name: string): { variables: string[]; tokens: string[] } {
  const source = componentFiles(name)
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');
  const found = readCss(cssIn(`src/components/${name}`));
  if (/from '\.\.\/\.\.\/internal\/Field/.test(source)) {
    const field = readCss(readFileSync(at('src/internal/Field.module.css'), 'utf8'));
    found.variables.push(...field.variables);
    found.tokens.push(...field.tokens);
  }
  if ([...found.variables, ...found.tokens].some(sampleValue)) return found;
  const base = /from '\.\.\/(\w+)(?:\/\w+)?'/.exec(source)?.[1];
  return base && base !== name ? cssFor(base) : found;
}

const sampleValue = (variable: string) => {
  if (/^--nixa-radius-/.test(variable)) return '0.25rem';
  if (/radius/.test(variable)) return '999px';
  if (/shadow/.test(variable)) return 'none';
  if (/(field-bg|surface(-\w+)?|soft)$/.test(variable) && !/inverse/.test(variable))
    return '#f0fdfa';
  if (/(-fg|text-inverse)$/.test(variable)) return '#ffffff';
  if (/-text(-\w+)?$/.test(variable)) return '#134e4a';
  if (/(-bg|border|accent|primary|inverse|ring|warning|solid)$/.test(variable)) return '#0f766e';
  if (/height$/.test(variable) && !/line/.test(variable)) return '3rem';
  if (/(modal-width|drawer-size)$/.test(variable)) return '40rem';
  return undefined;
};

/** A class that changes this component and nothing else. */
function customizationFor({ variables, tokens }: ReturnType<typeof cssFor>) {
  // The ones people change most come first
  const order = [/-(bg|accent|primary)$/, /-(fg|inverse|text)$/, /radius/, /border/];
  const rank = (variable: string) => {
    const index = order.findIndex((pattern) => pattern.test(variable));
    return index < 0 ? order.length : index;
  };
  const usable = (names: string[]) =>
    names
      .filter(sampleValue)
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 3);
  const own = usable(variables);
  const lines = (own.length ? own : usable(tokens)).map(
    (variable) => `  ${variable}: ${sampleValue(variable)};`,
  );
  return lines.length ? `.brand {\n${lines.join('\n')}\n}` : undefined;
}

// ── Put it together ────────────────────────────────────────────────────────
const titleOf = (id: string) => {
  const words = id.replace(/([a-z\d])([A-Z])/g, '$1 $2').split(' ');
  return words
    .map((word, i) => (i && !/^[A-Z]{2,}$/.test(word) ? word.toLowerCase() : word))
    .join(' ');
};

const storybookId = (title: string, id: string) => {
  const clean = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const words = id.replace(/([a-z\d])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2');
  return `${clean(title)}--${clean(words)}`;
};

const comment = (statement: ts.Statement) =>
  ts
    .getJSDocCommentsAndTags(statement)
    .map((doc) => ts.getTextOfJSDocComment(doc.comment))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim() || undefined;

async function build(name: string, storyPath: string, parts?: string[]): Promise<DocEntry> {
  const file = readStoryFile(storyPath);
  const title = text(property(file.meta, 'title'))!;
  const examples: Example[] = [];
  for (const [id, { story, statement }] of file.stories) {
    const setting = (...keys: string[]) =>
      property(story, 'parameters', ...keys) ?? property(file.meta, 'parameters', ...keys);
    examples.push({
      id,
      title: text(property(story, 'name')) ?? titleOf(id),
      description: comment(statement),
      code: await sampleFor(file, story),
      storyId: storybookId(title, id),
      layout: (text(setting('layout')) ?? 'centered') as Example['layout'],
      framed: setting('docs', 'story', 'inline')?.kind === ts.SyntaxKind.FalseKeyword,
      height: text(setting('docs', 'story', 'height')),
    });
  }
  const isComponent = parts !== undefined;
  const props = isComponent ? propTables([name, ...parts]) : [];
  for (const table of props) {
    for (const prop of table.props) {
      if (!prop.description) problems.push(`${table.name}.${prop.name} has no description`);
    }
  }
  const css = isComponent ? cssFor(name) : { variables: [], tokens: [] };
  const [main] = props;
  const takesClass = main?.element || main?.props.some((prop) => prop.name === 'className');
  const [first] = file.stories.values();
  return {
    name,
    examples,
    playground: first && playgroundFor(file, first.story, props[0]),
    props,
    ...css,
    customization: takesClass ? customizationFor(css) : undefined,
  };
}

const patterns = readdirSync(at('src/docs/patterns'))
  .filter((file) => file.endsWith('.stories.tsx'))
  .map((file) => file.replace('.stories.tsx', ''));

const entries = await Promise.all([
  ...components.map(({ name, parts = [] }) =>
    build(name, at('src/components', name, `${name}.stories.tsx`), parts),
  ),
  ...patterns.map((name) => build(name, at('src/docs/patterns', `${name}.stories.tsx`))),
]);

/** Today's date differs between the build and the visit, so these can't be prerendered. */
const usesToday = (files: string[]) =>
  files.some((file) => /new Date\(\)/.test(readFileSync(file, 'utf8')));

const loaders = entries.map(({ name }) => {
  const isPattern = patterns.includes(name);
  const folder = isPattern ? 'docs/patterns' : `components/${name}`;
  const files = isPattern
    ? []
    : [...componentFiles(name), at('src/components', name, `${name}.stories.tsx`)];
  const options = usesToday(files) ? ', { ssr: false }' : '';
  return `  ${name}: dynamic(() => import('../../src/${folder}/${name}.stories').then(storyRenderer)${options}),`;
});

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(out, 'docs'), { recursive: true });
for (const entry of entries) {
  writeFileSync(path.join(out, 'docs', `${entry.name}.json`), JSON.stringify(entry));
}
writeFileSync(
  path.join(out, 'previews.ts'),
  `'use client';

// Written by scripts/generate.ts
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { storyRenderer, type StoryProps } from '../lib/story';

/** One chunk per component, so a page only loads the previews it shows. */
export const previews: Record<string, ComponentType<StoryProps>> = {
${loaders.join('\n')}
};
`,
);

// ── Typecheck the samples ──────────────────────────────────────────────────
if (process.argv.includes('--check')) {
  const types = at('dist/index.d.ts');
  const entryPoint = existsSync(types) ? types : at('src/index.ts');
  const samples = new Map<string, string>();
  for (const entry of entries) {
    for (const example of entry.examples) {
      samples.set(
        at('site/.generated', `${entry.name}.${example.id}.tsx`).replaceAll('\\', '/'),
        example.code,
      );
    }
  }
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ['lib.es2020.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: [],
    paths: { [packageName]: [entryPoint] },
  };
  const host = ts.createCompilerHost(options);
  const { getSourceFile, fileExists, readFile } = host;
  host.fileExists = (file) => samples.has(file) || fileExists(file);
  host.readFile = (file) => samples.get(file) ?? readFile(file);
  host.getSourceFile = (file, ...rest) => {
    const sample = samples.get(file);
    return sample === undefined
      ? getSourceFile(file, ...rest)
      : ts.createSourceFile(file, sample, ts.ScriptTarget.ES2020, true, ts.ScriptKind.TSX);
  };
  const declarations = at('src/types/css.d.ts');
  const program = ts.createProgram([...samples.keys(), declarations], options, host);
  for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    problems.push(`${path.basename(diagnostic.file?.fileName ?? 'samples')}: ${message}`);
  }
  console.log(`Checked ${samples.size} samples against ${path.relative(root, entryPoint)}`);
}

if (problems.length) {
  console.error(`Documentation has problems\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
const count = entries.reduce((sum, { examples }) => sum + examples.length, 0);
console.log(`Documented ${entries.length} pages with ${count} examples`);
