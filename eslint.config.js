import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'dist',
      'node_modules',
      'storybook-static',
      'site-dist',
      'site/.next',
      'site/out',
      'site/.generated',
      'site/next-env.d.ts',
      'coverage',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  storybook.configs['flat/recommended'],
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { '@eslint-react': eslintReact, 'react-hooks': reactHooks },
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@eslint-react/no-missing-key': 'error',
      '@eslint-react/dom-no-dangerously-set-innerhtml': 'error',
      '@eslint-react/dom-no-script-url': 'error',
      '@eslint-react/dom-no-unsafe-target-blank': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
  {
    // Runs code inside the browser it opens
    files: ['scripts/check-next.mjs'],
    languageOptions: { globals: globals.browser },
  },
  {
    // The theme script is the package's own text
    files: ['next-app/**/*.tsx'],
    rules: { '@eslint-react/dom-no-dangerously-set-innerhtml': 'off' },
  },
);
