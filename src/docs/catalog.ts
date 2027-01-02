import { accessibility } from './accessibility.ts';

/**
 * Every component, by category. The homepage, component pages and search all
 * read from here; `catalog.test.ts` fails when an export is missing.
 */
export interface CatalogEntry {
  name: string;
  /** What it is and when to reach for it. */
  description: string;
  /** Shows a badge beside the name. Take it off in the release after its first. */
  isNew?: boolean;
  related?: string[];
  /** Keys beyond Tab and Enter: [keys, what they do]. */
  keyboard?: Array<[string, string]>;
  /** Exports documented on the same page. */
  parts?: string[];
}

export type CategoryName =
  | 'Foundation'
  | 'Buttons'
  | 'Forms'
  | 'Navigation'
  | 'Display'
  | 'Feedback'
  | 'Data'
  | 'Marketing'
  | 'Utilities';

export interface CatalogCategory {
  name: CategoryName;
  description: string;
  components: CatalogEntry[];
}

const menuKeys: Array<[string, string]> = [
  ['Arrow Down, Arrow Up', 'Open the menu, then move between items'],
  ['Home, End', 'First or last item'],
  ['Letters', 'Jump to the item that starts with them'],
  ['Escape', 'Close and return focus to the trigger'],
];
const dialogKeys: Array<[string, string]> = [
  ['Tab, Shift Tab', 'Move between controls, staying inside'],
  ['Escape', 'Close and return focus to where it was'],
];
const listKeys: Array<[string, string]> = [
  ['Arrow Down, Arrow Up', 'Open the list, then move between options'],
  ['Escape', 'Close the list'],
];

export const catalog: CatalogCategory[] = [
  {
    name: 'Foundation',
    description: 'Layout and type primitives that use the spacing scale.',
    components: [
      {
        name: 'Box',
        description: 'A div with spacing, size and colour props from the tokens.',
        related: ['Flex', 'Grid'],
      },
      {
        name: 'Flex',
        description: 'A flex container for rows with full control of alignment.',
        related: ['Stack', 'Spacer'],
      },
      {
        name: 'Grid',
        description: 'Even columns, or as many as fit when you set minChildWidth.',
        related: ['Flex', 'Container'],
      },
      {
        name: 'Stack',
        description: 'Children in a line with the same gap between them.',
        related: ['Flex', 'Divider'],
      },
      {
        name: 'Spacer',
        description: 'Pushes its neighbours apart, or adds a fixed gap.',
        related: ['Flex'],
      },
      {
        name: 'Divider',
        description: 'A thin line between groups of content, with an optional label.',
        related: ['Stack'],
      },
      {
        name: 'Container',
        description: 'Centres page content and caps its width.',
        related: ['Grid'],
      },
      {
        name: 'Text',
        description: 'Body copy, captions and labels in the type scale.',
        related: ['Heading', 'Link'],
      },
      {
        name: 'Heading',
        description: 'Titles. Set the level and the visual size separately.',
        related: ['Text'],
      },
      {
        name: 'Link',
        description: 'Inline links, with safe defaults for external ones.',
        related: ['LinkButton'],
      },
      {
        name: 'Icon',
        description: 'Sizes and labels an SVG from any icon set.',
        related: ['IconButton'],
      },
    ],
  },
  {
    name: 'Buttons',
    description: 'Actions, toggles and links that look like buttons.',
    components: [
      {
        name: 'Button',
        description: 'Runs an action. Use one primary button per view.',
        related: ['IconButton', 'LinkButton', 'ButtonGroup'],
      },
      {
        name: 'IconButton',
        description: 'A button that shows only an icon and always needs a label.',
        related: ['Button', 'Tooltip'],
      },
      {
        name: 'ToggleButton',
        description: 'A button that stays pressed, for things like bold or mute.',
        related: ['Switch', 'SegmentedControl'],
      },
      {
        name: 'LoadingButton',
        description: 'A button that shows progress in place while work runs.',
        related: ['Button', 'Spinner'],
      },
      {
        name: 'LinkButton',
        description: 'Goes somewhere, but looks like a button.',
        related: ['Button', 'Link'],
      },
      {
        name: 'ButtonGroup',
        description: 'Related buttons, spaced or joined into one shape.',
        related: ['Button', 'SegmentedControl'],
      },
      {
        name: 'CopyButton',
        description: 'Copies text and confirms it, on screen and to screen readers.',
        related: ['CodeBlock'],
      },
    ],
  },
  {
    name: 'Forms',
    description: 'Fields with labels, hints and errors built in.',
    components: [
      {
        name: 'Input',
        description: 'Single-line text with a label, hint, error and adornments.',
        related: ['Textarea', 'FormField'],
      },
      {
        name: 'PasswordInput',
        description: 'A password field with a show and hide button.',
        related: ['Input'],
      },
      {
        name: 'EmailInput',
        description: 'An input set up for email keyboards and autofill.',
        related: ['Input'],
      },
      {
        name: 'NumberInput',
        description: 'An exact number, with step buttons and limits.',
        related: ['Slider'],
        keyboard: [['Arrow Up, Arrow Down', 'Step the value']],
      },
      {
        name: 'SearchInput',
        description: 'A search field with a clear button.',
        related: ['CommandPalette', 'Autocomplete'],
      },
      { name: 'Textarea', description: 'Text over several lines.', related: ['Input'] },
      {
        name: 'Checkbox',
        description: 'Turns an option on or off, or picks several from a list.',
        related: ['Switch', 'Radio'],
        keyboard: [['Space', 'Toggle']],
      },
      {
        name: 'Radio',
        description: 'One choice from a short list where every option should be visible.',
        related: ['Select', 'SegmentedControl'],
        keyboard: [['Arrow keys', 'Choose the next or previous option']],
        parts: ['RadioGroup'],
      },
      {
        name: 'Switch',
        description: 'Turns a setting on or off, taking effect at once.',
        related: ['Checkbox'],
        keyboard: [['Space', 'Toggle']],
      },
      {
        name: 'Select',
        description: 'One choice from a list, using the native picker.',
        related: ['Autocomplete', 'MultiSelect'],
      },
      {
        name: 'MultiSelect',
        description: 'Several choices from a list in a small space.',
        related: ['Select', 'Checkbox'],
        keyboard: [...listKeys, ['Space, Enter', 'Toggle the option']],
      },
      {
        name: 'Autocomplete',
        description: 'Type to filter a long list, then choose one.',
        related: ['Select', 'CommandPalette'],
        keyboard: [...listKeys, ['Enter', 'Choose the option']],
      },
      {
        name: 'SegmentedControl',
        description: 'Switches between two to five views or modes.',
        related: ['Tabs', 'Radio'],
        keyboard: [['Arrow keys', 'Choose the next or previous option']],
      },
      {
        name: 'DatePicker',
        description: 'A date field that opens a calendar.',
        related: ['DateRangePicker', 'Calendar'],
        keyboard: [
          ['Arrow keys', 'Move by day or week'],
          ['Page Up, Page Down', 'Previous or next month'],
          ['Escape', 'Close the calendar'],
        ],
      },
      {
        name: 'DateRangePicker',
        description: 'A first and last day in one field, for stays and reports.',
        isNew: true,
        related: ['DatePicker', 'Calendar'],
        keyboard: [
          ['Arrow keys', 'Move by day or week'],
          ['Enter', 'Choose the first day, then the last'],
          ['Page Up, Page Down', 'Previous or next month'],
          ['Escape', 'Close without changing the dates'],
        ],
      },
      {
        name: 'Slider',
        description: 'A number where the rough position matters more than the digits.',
        related: ['NumberInput'],
        keyboard: [
          ['Arrow keys', 'One step'],
          ['Page Up, Page Down', 'A bigger step'],
          ['Home, End', 'Minimum or maximum'],
        ],
      },
      {
        name: 'Rating',
        description: 'Collects a star rating, or shows an average.',
        related: ['Radio'],
        keyboard: [['Arrow keys', 'Change the rating']],
      },
      {
        name: 'OTPInput',
        description: 'One-time codes, with paste and SMS autofill.',
        related: ['Input'],
        keyboard: [
          ['Arrow Left, Arrow Right', 'Move between digits'],
          ['Backspace', 'Clear, then move back'],
        ],
      },
      {
        name: 'FileUpload',
        description: 'Choose files or drop them in, with type and size checks.',
        related: ['ProgressBar'],
      },
      {
        name: 'FormField',
        description: 'Gives a control from elsewhere the same label, hint and error.',
        related: ['Input', 'Label'],
      },
      {
        name: 'Label',
        description: 'Names a control you have built yourself.',
        related: ['FormField'],
      },
      {
        name: 'HelperText',
        description: 'A quiet hint under a control.',
        related: ['ErrorMessage'],
      },
      {
        name: 'ErrorMessage',
        description: 'Says what is wrong with a control and how to fix it.',
        related: ['HelperText', 'Alert'],
      },
    ],
  },
  {
    name: 'Navigation',
    description: 'Ways to move around an app or a page.',
    components: [
      {
        name: 'Navbar',
        description: 'The bar across the top: brand, links and account controls.',
        related: ['Sidebar', 'Drawer'],
      },
      {
        name: 'Sidebar',
        description: 'Side navigation that can shrink to its icons.',
        related: ['Navbar', 'Drawer'],
        parts: ['SidebarGroup', 'SidebarItem'],
      },
      {
        name: 'Breadcrumb',
        description: 'Shows where a page sits, and the way back up.',
        related: ['Navbar'],
      },
      {
        name: 'Tabs',
        description: 'Switches between panels of one page.',
        related: ['SegmentedControl', 'Accordion'],
        keyboard: [
          ['Arrow keys', 'Next or previous tab'],
          ['Home, End', 'First or last tab'],
        ],
        parts: ['TabsList', 'TabsTrigger', 'TabsContent'],
      },
      {
        name: 'Pagination',
        description: 'Moves through a long list a page at a time.',
        related: ['InfiniteScroll', 'Table'],
      },
      {
        name: 'Menu',
        description: 'A list of actions. Use Dropdown to open it from a button.',
        related: ['Dropdown'],
        keyboard: menuKeys.slice(1),
        parts: ['MenuItem', 'MenuLabel', 'MenuSeparator'],
      },
      {
        name: 'Dropdown',
        description: 'A button that opens a menu of actions.',
        related: ['Menu', 'Popover'],
        keyboard: menuKeys,
      },
      {
        name: 'Drawer',
        description: 'A panel that slides in from an edge and keeps the page behind it.',
        related: ['Modal', 'Sidebar'],
        keyboard: dialogKeys,
      },
      {
        name: 'Stepper',
        description: 'Progress through a task with a fixed order.',
        related: ['ProgressBar', 'Timeline'],
      },
      {
        name: 'CommandPalette',
        description: 'Search every page and action from the keyboard.',
        related: ['Autocomplete', 'Dropdown'],
        keyboard: [
          ['Ctrl K, Command K', 'Open or close'],
          ['Arrow Down, Arrow Up', 'Move between results'],
          ['Enter', 'Run the command'],
          ['Escape', 'Close'],
        ],
      },
    ],
  },
  {
    name: 'Display',
    description: 'Content, status and progress.',
    components: [
      {
        name: 'Card',
        description: 'Groups content about one thing.',
        related: ['StatCard'],
        parts: ['CardHeader', 'CardBody', 'CardFooter'],
      },
      { name: 'StatCard', description: 'One number, and how it changed.', related: ['Card'] },
      {
        name: 'Avatar',
        description: 'A person or team, with initials when there is no photo.',
        related: ['Badge'],
        parts: ['AvatarGroup'],
      },
      { name: 'Badge', description: 'A short status or count.', related: ['Tag', 'Chip'] },
      {
        name: 'Chip',
        description: 'A small item that can be selected or removed.',
        related: ['Tag', 'Badge'],
      },
      { name: 'Tag', description: 'A static category or keyword.', related: ['Chip', 'Badge'] },
      {
        name: 'Tooltip',
        description: 'A short description on hover and focus. Never for essential information.',
        related: ['Popover'],
        keyboard: [['Escape', 'Hide']],
      },
      {
        name: 'Popover',
        description: 'Small interactive content anchored to a button.',
        related: ['Tooltip', 'Dropdown', 'Modal'],
        keyboard: [['Escape', 'Close and return focus to the trigger']],
      },
      {
        name: 'Accordion',
        description: 'Sections that open one at a time, or several.',
        related: ['Collapse', 'Tabs'],
        keyboard: [
          ['Arrow Down, Arrow Up', 'Next or previous heading'],
          ['Home, End', 'First or last heading'],
        ],
        parts: ['AccordionItem', 'AccordionTrigger', 'AccordionContent'],
      },
      {
        name: 'Collapse',
        description: 'Animates content open and closed.',
        related: ['Accordion'],
      },
      {
        name: 'ProgressBar',
        description: 'How far along something is, or that it is still going.',
        related: ['CircularProgress', 'Spinner'],
      },
      {
        name: 'CircularProgress',
        description: 'Progress in a small square space.',
        related: ['ProgressBar', 'Spinner'],
      },
      {
        name: 'Skeleton',
        description: 'Holds the shape of content while it loads.',
        related: ['Spinner'],
      },
      {
        name: 'EmptyState',
        description: 'Says why there is nothing here and what to do next.',
        related: ['Alert'],
      },
      {
        name: 'Timeline',
        description: 'Events in the order they happened.',
        parts: ['TimelineItem'],
        related: ['Stepper'],
      },
      { name: 'Kbd', description: 'A key on the keyboard.', related: ['CommandPalette'] },
      {
        name: 'CodeBlock',
        description: 'A code sample with highlighting and a copy button.',
        related: ['CopyButton'],
      },
    ],
  },
  {
    name: 'Feedback',
    description: 'Messages, confirmations and waiting.',
    components: [
      {
        name: 'Alert',
        description: 'A message that stays on the page, next to what it is about.',
        related: ['Toast'],
      },
      {
        name: 'Toast',
        description: 'Confirms something in the corner, then leaves.',
        related: ['Snackbar', 'Alert'],
        parts: ['ToastProvider', 'ToastViewport'],
      },
      {
        name: 'Snackbar',
        description: 'One brief message at the bottom of the screen.',
        related: ['Toast'],
        parts: ['SnackbarProvider'],
      },
      {
        name: 'Modal',
        description: 'A focused task on top of the page.',
        related: ['Dialog', 'Drawer'],
        keyboard: dialogKeys,
      },
      {
        name: 'Dialog',
        description: 'Asks a question before going ahead.',
        parts: ['DialogConfirmFooter'],
        related: ['Modal'],
        keyboard: dialogKeys,
      },
      {
        name: 'Spinner',
        description: 'Something is loading, with no idea how long.',
        related: ['Skeleton', 'ProgressBar'],
      },
    ],
  },
  {
    name: 'Data',
    description: 'Tables, lists, trees, dates and boards.',
    components: [
      {
        name: 'Table',
        description: 'Rows and columns. DataTable adds sorting, selection and loading.',
        related: ['Pagination', 'List'],
        parts: [
          'DataTable',
          'TableHeader',
          'TableBody',
          'TableRow',
          'TableHead',
          'TableCell',
          'TableCaption',
        ],
      },
      {
        name: 'List',
        description: 'Rows of things, each of which can be a link or a button.',
        related: ['Table'],
        parts: ['ListItem'],
      },
      {
        name: 'TreeView',
        description: 'Nested items such as files and folders.',
        parts: ['TreeNode'],
        related: ['List', 'Accordion'],
        keyboard: [
          ['Arrow Down, Arrow Up', 'Next or previous visible item'],
          ['Arrow Right', 'Expand, then go to the first child'],
          ['Arrow Left', 'Collapse, then go to the parent'],
          ['Home, End', 'First or last item'],
        ],
      },
      {
        name: 'Calendar',
        description: 'A month to pick a day from, always visible.',
        related: ['DatePicker', 'DateRangePicker'],
        keyboard: [
          ['Arrow keys', 'Move by day or week'],
          ['Home, End', 'Start or end of the week'],
          ['Page Up, Page Down', 'Previous or next month'],
          ['Shift Page Up, Shift Page Down', 'Previous or next year'],
        ],
      },
      {
        name: 'KanbanBoard',
        description: 'Cards that move between columns, by mouse or keyboard.',
        related: ['List'],
        keyboard: [
          ['Space', 'Pick up or drop a card'],
          ['Arrow Left, Arrow Right', 'Choose a column'],
          ['Escape', 'Cancel'],
        ],
      },
    ],
  },
  {
    name: 'Marketing',
    description: 'Text, cards and backgrounds that move, for landing pages.',
    components: [
      {
        name: 'TextReveal',
        isNew: true,
        description: 'A headline that fades in word by word.',
        related: ['Typewriter', 'TextHighlight'],
      },
      {
        name: 'Typewriter',
        isNew: true,
        description: 'Text that appears as if someone is typing it.',
        related: ['FlipWords', 'TextReveal'],
      },
      {
        name: 'FlipWords',
        isNew: true,
        description: 'One place in a sentence that goes through several words.',
        related: ['Typewriter', 'TextHighlight'],
      },
      {
        name: 'TextHighlight',
        isNew: true,
        description: 'Draws a marker or a line under the words that matter.',
        related: ['TextReveal'],
      },
      {
        name: 'BentoGrid',
        isNew: true,
        description: 'Boxes of different sizes that show what a product does.',
        related: ['HoverCardGrid', 'Grid'],
        parts: ['BentoItem'],
      },
      {
        name: 'TiltCard',
        isNew: true,
        description: 'A card that leans towards the pointer.',
        related: ['PinCard', 'Card'],
        parts: ['TiltCardLayer'],
      },
      {
        name: 'PinCard',
        isNew: true,
        description: 'A card that leans back and raises a label on a pin.',
        related: ['TiltCard', 'Card'],
      },
      {
        name: 'HoverCardGrid',
        isNew: true,
        description: 'Cards with one highlight that slides between them.',
        related: ['BentoGrid', 'Card'],
        parts: ['HoverCardItem'],
      },
      {
        name: 'Spotlight',
        isNew: true,
        description: 'Light from above that follows the mouse.',
        related: ['LampBackground', 'AuroraBackground'],
      },
      {
        name: 'Sparkles',
        isNew: true,
        description: 'Small lights that twinkle behind content.',
        related: ['Meteors'],
      },
      {
        name: 'LampBackground',
        isNew: true,
        description: 'A lamp above a headline that opens once.',
        related: ['Spotlight'],
      },
      {
        name: 'BeamsBackground',
        isNew: true,
        description: 'Thin curves with light running along them.',
        related: ['Meteors', 'PatternBackground'],
      },
      {
        name: 'AuroraBackground',
        isNew: true,
        description: 'Soft bands of colour that drift behind content.',
        related: ['WavesBackground', 'Spotlight'],
      },
      {
        name: 'Meteors',
        isNew: true,
        description: 'Streaks of light that fall behind content.',
        related: ['Sparkles', 'BeamsBackground'],
      },
      {
        name: 'WavesBackground',
        isNew: true,
        description: 'Waves that roll along the bottom of a section.',
        related: ['AuroraBackground'],
      },
      {
        name: 'PatternBackground',
        isNew: true,
        description: 'Dots, a grid or slanted lines behind content.',
        related: ['BeamsBackground'],
      },
      {
        name: 'GradientBorder',
        isNew: true,
        description: 'A border with light going round it.',
        related: ['Card', 'Button'],
      },
    ],
  },
  {
    name: 'Utilities',
    description: 'Theming, loading, errors and other plumbing.',
    components: [
      {
        name: 'ThemeProvider',
        description: 'One light or dark theme for the whole app.',
        related: ['ThemeSwitcher'],
      },
      {
        name: 'ThemeSwitcher',
        description: 'Lets people choose light, dark or system.',
        related: ['ThemeProvider'],
      },
      {
        name: 'LanguageSwitcher',
        description: 'Lets people choose a language.',
        related: ['Select'],
      },
      {
        name: 'ScrollToTop',
        description: 'A button that appears on long pages.',
        related: ['InfiniteScroll'],
      },
      {
        name: 'InfiniteScroll',
        description: 'Loads more as the end comes into view.',
        related: ['Pagination'],
      },
      {
        name: 'ErrorBoundary',
        description: 'Shows a way to recover when part of the app crashes.',
        related: ['SuspenseWrapper', 'Alert'],
      },
      {
        name: 'SuspenseWrapper',
        description: 'Suspense with a sensible loading state.',
        related: ['ErrorBoundary', 'Spinner'],
      },
      {
        name: 'Portal',
        description: 'Renders children elsewhere in the page.',
        related: ['Modal'],
      },
      { name: 'VisuallyHidden', description: 'Text for screen readers only.', related: ['Icon'] },
    ],
  },
];

export const components = catalog.flatMap((category) =>
  category.components.map((entry) => ({
    ...entry,
    category: category.name,
    accessibility: accessibility[entry.name] ?? [],
  })),
);

export const findComponent = (name: string) => components.find((entry) => entry.name === name);

/** Storybook address of a page, from its sidebar title. */
export const docsPath = (title: string) => `?path=/docs/${idOf(title)}--docs`;

const idOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const titleOf = (name: string) => `Components/${findComponent(name)?.category}/${name}`;

/** What Storybook calls it in its sidebar. */
export const componentId = (name: string) => idOf(titleOf(name));

export const componentPath = (name: string) => docsPath(titleOf(name));
