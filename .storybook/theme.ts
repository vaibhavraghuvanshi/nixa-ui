import { create } from 'storybook/theming/create';

/**
 * Nixa UI Storybook manager themes.
 * Values mirror the semantic tokens in `src/tokens/tokens.css` so the Storybook
 * chrome reads as part of the design system rather than a default install.
 */

const shared = {
  brandTitle: 'Nixa UI',
  brandUrl: 'https://github.com/vaibhavraghuvanshi/nixa-ui',
  brandTarget: '_self' as const,

  fontBase:
    "'Geist Variable', 'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontCode:
    "'Geist Mono Variable', 'Geist Mono', ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
};

export const lightTheme = create({
  ...shared,
  base: 'light',

  colorPrimary: '#4f46e5',
  colorSecondary: '#4f46e5',

  appBg: '#fafafa',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e4e4e7',
  appBorderRadius: 10,

  textColor: '#09090b',
  textMutedColor: '#71717a',
  textInverseColor: '#fafafa',

  barTextColor: '#71717a',
  barSelectedColor: '#09090b',
  barHoverColor: '#09090b',
  barBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#e4e4e7',
  inputTextColor: '#09090b',
  inputBorderRadius: 8,

  booleanBg: '#f4f4f5',
  booleanSelectedBg: '#ffffff',
});

export const darkTheme = create({
  ...shared,
  base: 'dark',

  colorPrimary: '#818cf8',
  colorSecondary: '#6366f1',

  /* Near-black chrome with hairline zinc borders */
  appBg: '#09090b',
  appContentBg: '#09090b',
  appPreviewBg: '#09090b',
  appBorderColor: '#27272a',
  appBorderRadius: 10,

  textColor: '#fafafa',
  textMutedColor: '#a1a1aa',
  textInverseColor: '#09090b',

  barTextColor: '#a1a1aa',
  barSelectedColor: '#fafafa',
  barHoverColor: '#fafafa',
  barBg: '#09090b',

  inputBg: '#111113',
  inputBorder: '#27272a',
  inputTextColor: '#fafafa',
  inputBorderRadius: 8,

  booleanBg: '#18181b',
  booleanSelectedBg: '#27272a',
});

export default darkTheme;
