/** The guides, which live in `src/docs` and appear in Storybook too. */
export interface Guide {
  title: string;
  slug: string;
  section: 'Overview' | 'Foundations' | 'Guides';
  description: string;
  /** Path under `src/docs`. */
  file: string;
}

export const guides: Guide[] = [
  {
    title: 'Getting Started',
    slug: 'getting-started',
    section: 'Overview',
    description: 'Install Nixa UI, add the styles and use your first React component.',
    file: 'overview/GettingStarted.mdx',
  },
  {
    title: 'Migrating',
    slug: 'migrating',
    section: 'Overview',
    description: 'What to change when you move from an earlier version of Nixa UI.',
    file: 'overview/Migrating.mdx',
  },
  {
    title: 'Contributing',
    slug: 'contributing',
    section: 'Overview',
    description: 'Set up the project, add a component and follow the rules they all share.',
    file: 'overview/Contributing.mdx',
  },
  {
    title: 'Theming',
    slug: 'theming',
    section: 'Foundations',
    description: 'Use your brand colours in light and dark by changing a few CSS variables.',
    file: 'foundations/Theming.mdx',
  },
  {
    title: 'Colors',
    slug: 'colors',
    section: 'Foundations',
    description: 'Every colour token, named for its job so one name works in light and dark.',
    file: 'foundations/Colors.mdx',
  },
  {
    title: 'Typography',
    slug: 'typography',
    section: 'Foundations',
    description: 'The type scale, and how to use your own typeface.',
    file: 'foundations/Typography.mdx',
  },
  {
    title: 'Layout',
    slug: 'layout',
    section: 'Foundations',
    description: 'The spacing, radius and shadow scales behind every component.',
    file: 'foundations/Layout.mdx',
  },
  {
    title: 'Motion',
    slug: 'motion',
    section: 'Foundations',
    description: 'Animation timings, and what happens when someone prefers reduced motion.',
    file: 'foundations/Motion.mdx',
  },
  {
    title: 'CSS Variables',
    slug: 'css-variables',
    section: 'Foundations',
    description: 'A searchable list of every CSS variable, with its light and dark value.',
    file: 'foundations/CSSVariables.mdx',
  },
  {
    title: 'Accessibility',
    slug: 'accessibility',
    section: 'Foundations',
    description: 'What the components take care of, and what is still yours to check.',
    file: 'foundations/Accessibility.mdx',
  },
  {
    title: 'Forms',
    slug: 'forms',
    section: 'Guides',
    description: 'Validation and native submits, with or without React Hook Form.',
    file: 'guides/Forms.mdx',
  },
  {
    title: 'Hooks',
    slug: 'hooks',
    section: 'Guides',
    description: 'The React hooks the components use, ready for your own.',
    file: 'guides/Hooks.mdx',
  },
  {
    title: 'Helpers',
    slug: 'helpers',
    section: 'Guides',
    description: 'Small functions for joining class names and reading tokens in JavaScript.',
    file: 'guides/Helpers.mdx',
  },
  {
    title: 'Tailwind CSS',
    slug: 'tailwind-css',
    section: 'Guides',
    description: 'Use Nixa UI with Tailwind CSS 4, so your utilities win over component styles.',
    file: 'guides/Tailwind.mdx',
  },
];

export interface Pattern {
  name: string;
  title: string;
  slug: string;
  description: string;
}

/** Whole screens, from the stories in `src/docs/patterns`. */
export const patterns: Pattern[] = [
  {
    name: 'SignIn',
    title: 'Sign in',
    slug: 'sign-in',
    description: 'A sign-in form with validation, a password field and an error message.',
  },
  {
    name: 'Dashboard',
    title: 'Dashboard',
    slug: 'dashboard',
    description: 'A responsive app screen with a navbar, sidebar, statistics and a data table.',
  },
  {
    name: 'Settings',
    title: 'Settings',
    slug: 'settings',
    description:
      'A settings page with a profile form, notification switches and a delete that asks first.',
  },
  {
    name: 'DataStates',
    title: 'Data states',
    slug: 'data-states',
    description: 'One list while it loads, when it is empty, when it fails and when it works.',
  },
];
