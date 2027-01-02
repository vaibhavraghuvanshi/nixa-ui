/**
 * What each component does for assistive technology, and what is left to the
 * person using it. `catalog.test.ts` fails when a component has no notes.
 */
export const accessibility: Record<string, string[]> = {
  Box: ['Has no role of its own. Use `as` to render a landmark such as `section` or `main`.'],
  Flex: [
    'Layout only. Keep the order in the code the same as the order on screen, because focus and screen readers follow the code.',
  ],
  Grid: [
    'Layout only, not a data grid. Use `Table` for data that needs row and column headings.',
    'Focus and screen readers follow the order in the code, not the position in the grid.',
  ],
  Stack: [
    'Layout only. For a group of related items that should be announced as a list, use `List`.',
  ],
  Spacer: ['Hidden from assistive technology.'],
  Divider: [
    'A horizontal divider is an `<hr>`. Vertical and labelled ones have the `separator` role.',
    'If the line is only decoration, a border in CSS makes less noise for screen readers.',
  ],
  Container: ['Has no role of its own. Put it inside a landmark such as `<main>`.'],
  Text: ['Use `Heading` for titles. Large text in a paragraph is not announced as a heading.'],
  Heading: [
    'The heading level and the visual size are separate, so the outline can stay in order whatever the design needs.',
    'Go down one level at a time.',
  ],
  Link: [
    'Write link text that makes sense on its own. Avoid “click here”.',
    'Links that open a new tab get `rel="noopener noreferrer"`. Say in the text that a new tab opens.',
  ],
  Icon: [
    'Hidden from screen readers unless you pass `label`, which gives it an image role and a name.',
    'Leave `label` out when text beside the icon already says the same thing.',
  ],
  Button: [
    'Renders a native `<button>`, so Enter and Space work without extra code.',
    'Icons passed to `leftIcon` and `rightIcon` are hidden from screen readers. With `iconOnly`, add an `aria-label`.',
    'A loading button is disabled, so it can’t be pressed twice.',
  ],
  IconButton: [
    'TypeScript requires `aria-label`, because the icon alone has no name.',
    'Sets `aria-busy` while loading.',
  ],
  ToggleButton: [
    'Announces its state with `aria-pressed`.',
    'Keep the label the same in both states. “Mute, pressed” is clear, “Unmute, pressed” is not.',
  ],
  LoadingButton: [
    'Disabled while loading, so work can’t start twice.',
    'Pass `loadingText` to say what is happening instead of showing only a spinner.',
  ],
  LinkButton: [
    'Renders a real link, so it can be opened in a new tab and is announced as a link.',
    'When disabled it loses its address, leaves the tab order and is announced as unavailable.',
  ],
  ButtonGroup: [
    'Has the `group` role. Add an `aria-label` that says what the buttons have in common.',
  ],
  CopyButton: [
    'Announces that the text was copied through a status message, so the change of icon isn’t the only sign.',
    'Set `label` to say what is copied when a page has several.',
  ],
  Input: [
    '`label`, `hint` and `error` are connected to the field, so they are read out with it.',
    'An error also sets `aria-invalid`.',
    'With no visible `label`, add an `aria-label`. A placeholder is not a label.',
  ],
  PasswordInput: [
    'The show and hide button has a name that changes with what it does.',
    'Password managers work, because it is a native password field.',
  ],
  EmailInput: [
    'A native email field, so phones show the right keyboard and browsers can fill it in.',
  ],
  NumberInput: [
    'The step buttons are named “Increase value” and “Decrease value”.',
    'The hint and error are connected to the field.',
  ],
  SearchInput: [
    'The clear button is named “Clear search”.',
    'Give it a `label` or an `aria-label`, since the magnifying glass alone says nothing.',
  ],
  Textarea: [
    '`label`, `hint` and `error` are connected to the field, and an error sets `aria-invalid`.',
  ],
  Checkbox: [
    'A native checkbox with a connected label, so the label is part of the click area.',
    'Errors are announced when they appear.',
  ],
  Radio: [
    'Use `RadioGroup` with a `label`. The group is announced before the options.',
    'The group is one stop for Tab. Arrow keys move inside it.',
  ],
  Switch: [
    'Has the `switch` role and is announced as on or off.',
    'Use it for changes that happen at once. In a form with a save button, use `Checkbox`.',
  ],
  Select: [
    'A native `<select>`, so it works with every screen reader and opens the phone’s own picker.',
    '`label`, `hint` and `error` are connected to the field.',
  ],
  MultiSelect: [
    'The list is announced as one that takes several choices, and each option says whether it is chosen.',
    'Focus stays on the control while arrow keys move through the options.',
  ],
  Autocomplete: [
    'Follows the ARIA combobox pattern. Focus stays in the field while arrow keys move through the suggestions.',
    'Changes to the results are announced.',
  ],
  SegmentedControl: [
    'A radio group. It is one stop for Tab, and arrow keys change the choice.',
    'Give the group an `aria-label`. With `iconOnly`, the labels stay available to screen readers.',
  ],
  DatePicker: [
    'The calendar opens in a labelled dialog and focus returns to the field when it closes.',
    'Days are read out in full, in the language set by `locale`.',
  ],
  DateRangePicker: [
    'The first and last day are named as such, and a message says which one to choose next.',
    'Days you can’t pick stay reachable with the arrow keys, so nobody skips over them unannounced.',
    'Focus returns to the field when the calendar closes.',
  ],
  Slider: [
    'A native range input, so arrow keys, Page Up, Page Down, Home and End work.',
    'Pass `formatValue` to have “$1,200” read out instead of “1200”.',
  ],
  Rating: [
    'A radio group when people can change it, and a single image with a text description when they can’t.',
    'Each choice is named, such as “4 stars”.',
  ],
  OTPInput: [
    'The boxes are a labelled group, and each one is named by its position.',
    'Paste and codes from text messages fill every box at once.',
  ],
  FileUpload: [
    'The drop area is also a button, so no one has to drag.',
    'Buttons that remove a file include the file’s name.',
  ],
  FormField: [
    'Connects the label, hint and error to the control you give it.',
    'The control has to accept `id`, `aria-describedby` and `aria-invalid`.',
  ],
  Label: ['Set `htmlFor` to the control’s `id`. Clicking the label then focuses the control.'],
  HelperText: ['Give it an `id` and point the control’s `aria-describedby` at it.'],
  ErrorMessage: [
    'Has the `alert` role, so it is announced when it appears.',
    'Point the control’s `aria-describedby` at it, and set `aria-invalid`.',
  ],
  Navbar: [
    'The links sit in a labelled `<nav>` landmark. Change the label when a page has more than one.',
  ],
  Sidebar: [
    'A labelled `<nav>` landmark. When it shrinks to icons, the names stay available to screen readers.',
    'The collapse button says whether the sidebar is open.',
  ],
  Breadcrumb: [
    'A `<nav>` landmark named “Breadcrumb”. The last item is marked as the current page.',
    'Separators are hidden from screen readers.',
  ],
  Tabs: [
    'Follows the ARIA tabs pattern. The tab list is one stop for Tab.',
    'Use `activation="manual"` when showing a panel is slow, so arrow keys don’t load every one on the way.',
  ],
  Pagination: [
    'A `<nav>` landmark named “Pagination”. Every button says which page it goes to, and the current one is marked.',
  ],
  Menu: [
    'Has the `menu` role, which is for actions. For a list of pages, use links in a `<nav>`.',
    'Separators and group labels can’t be focused.',
  ],
  Dropdown: [
    'Focus moves into the menu when it opens and back to the button when it closes.',
    'Has the `menu` role, which is for actions. For other content, use `Popover`.',
  ],
  Drawer: [
    'A modal dialog. Focus moves in, stays in and goes back when it closes.',
    'Always pass `title`, or an `aria-label` when the design has none.',
  ],
  Stepper: [
    'An ordered list, so the number of steps is announced. The current one is marked with `aria-current="step"`.',
  ],
  CommandPalette: [
    'A modal dialog with a combobox. Focus stays in the search field while arrow keys move through the results.',
    'Also offer a visible way to open it. A shortcut on its own is hard to find.',
  ],
  Card: [
    'Has no role of its own. Start with a `Heading` so people can jump to it.',
    'A card that can be clicked needs a real link or button inside, or around it.',
  ],
  StatCard: [
    'The arrow is read out as “Up” or “Down”, so colour isn’t the only sign of the direction.',
    'Sets `aria-busy` while loading.',
  ],
  Avatar: [
    'Announced as an image with the person’s name.',
    'The status dot is only a colour. Say the status in text as well when it matters.',
  ],
  Badge: [
    'Plain text to a screen reader. Make sure it makes sense without its colour.',
    'A bare number needs context, such as “4 unread”.',
  ],
  Chip: [
    'A chip that can be selected is a button with `aria-pressed`.',
    'Set `removeLabel` to include the name, such as “Remove Design”.',
  ],
  Tag: ['Plain text to a screen reader. Use `Chip` for tags people can press.'],
  Tooltip: [
    'Opens on focus as well as hover, and Escape hides it.',
    'Read out as a description after the control’s name. It doesn’t replace a label.',
    'Touch screens have no hover, so never put essential information in one.',
  ],
  Popover: [
    'The button says whether the popover is open. Focus goes back to it on Escape.',
    'Pass `title`, or an `aria-label`, so the dialog has a name.',
  ],
  Accordion: [
    'Each heading is a button that says whether its section is open.',
    'Each section is a region named by its heading.',
  ],
  Collapse: [
    'Closed content is hidden from screen readers as well as from view.',
    'Put `aria-expanded` on the button that controls it.',
  ],
  ProgressBar: [
    'Announces its value. Without a value it is announced as busy, with no percentage.',
    'Pass `label` or `aria-label` to say what is in progress.',
  ],
  CircularProgress: [
    'Announces its value. Without one it is named “Loading”.',
    'Pass `label` to say what is in progress.',
  ],
  Skeleton: [
    'Hidden from screen readers. Set `aria-busy` on the area that is loading, or announce it in a status message.',
    'The shimmer stops when someone prefers reduced motion.',
  ],
  EmptyState: [
    'The picture is hidden from screen readers. The title and text have to say everything.',
  ],
  Timeline: [
    'An ordered list, so the number of events is announced. `time` renders a `<time>` element.',
    'The icons are hidden from screen readers. Put the status in text.',
  ],
  Kbd: [
    'Uses `<kbd>`. Symbols such as ⌘ are read out differently everywhere, so spell keys out in help text.',
  ],
  CodeBlock: [
    'The code can be focused, so long lines can be scrolled from the keyboard.',
    'Line numbers are hidden from screen readers and left out when copying.',
  ],
  Alert: [
    'Has the `alert` role, so it interrupts and is read out when it appears.',
    'The title should say what kind of message it is, so colour isn’t the only sign.',
  ],
  Toast: [
    'Errors interrupt. Everything else waits until the screen reader is free.',
    'The countdown pauses while the pointer or focus is on the toast.',
    'Never put the only copy of important information in one.',
  ],
  Snackbar: [
    'Announced politely, without moving focus.',
    'The countdown pauses while the pointer or focus is on it.',
  ],
  Modal: [
    'Focus moves in when it opens, stays in, and goes back when it closes.',
    '`title` names the dialog and `description` is read out after it. Without a title, add an `aria-label`.',
  ],
  Dialog: [
    'Everything `Modal` does.',
    'Label the buttons with what they do, such as “Delete project”, not “Yes”.',
  ],
  Spinner: [
    'A status message, so it is announced when it appears.',
    'Beside text that already says something is loading, hide it with `aria-hidden`.',
  ],
  Table: [
    'Native table elements, so screen readers can read out headings with each cell.',
    'Sorted columns say which way they are sorted, and row checkboxes are named.',
    'Tables that scroll can be scrolled from the keyboard. Add a `caption` to name the table.',
  ],
  List: ['A real `<ul>` or `<ol>`, so the number of items is announced.'],
  TreeView: [
    'Follows the ARIA tree pattern, and is one stop for Tab.',
    'Each item says its level, and whether it is open and selected. Add an `aria-label` to the tree.',
  ],
  Calendar: [
    'Follows the ARIA grid pattern. Days are read out in full, and today is marked.',
    'The month is announced when it changes.',
  ],
  KanbanBoard: [
    'Cards can be moved without dragging, and each move is announced.',
    'Give the board an `aria-label`.',
  ],
  ThemeProvider: ['Follows the operating system’s light or dark setting until someone chooses.'],
  ThemeSwitcher: [
    'Every variant has a name that says what it changes. Set `aria-label` to translate it.',
  ],
  LanguageSwitcher: [
    'With buttons, each one carries its own `lang`, so its name is pronounced correctly.',
    'Write each language in that language: “Deutsch”, not “German”. Set `lang` on `<html>` when it changes.',
  ],
  TextReveal: [
    'Renders a `<span>`, so put it inside a `Heading` or `Text` to give it meaning.',
    'Screen readers get the whole text at once, also with `by="character"`.',
    'With reduced motion the text is simply there.',
  ],
  Typewriter: [
    'Screen readers get every text at once and never hear single letters.',
    'Typing that goes on for more than about five seconds comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion the first text is shown in full, so don’t rely on the later ones.',
  ],
  FlipWords: [
    'Screen readers get all the words as one list, and changes are not announced.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion only the first word is shown, so the sentence has to work with it.',
  ],
  TextHighlight: [
    'Renders a `<mark>`. Most screen readers don’t announce it, so don’t let the highlight be the only thing that carries meaning.',
  ],
  BentoGrid: [
    'Focus and screen readers follow the order in the code, so put the most important box first.',
    'A link in the title covers the box, but screen readers still hear one link with a short name.',
    'Set `headingLevel` so the titles fit the outline of the page.',
  ],
  TiltCard: [
    'The movement is only decoration. With touch or reduced motion the card stays flat.',
    'Has no role of its own, and nothing happens on click. Put a button or a link inside.',
  ],
  PinCard: [
    'The label is always there for screen readers. Where nothing can hover, or with reduced motion, it is always visible too.',
    'A link in the title covers the card. The pin also rises when that link has focus.',
  ],
  HoverCardGrid: [
    'The highlight follows keyboard focus as well as the pointer.',
    'A link in the title covers the card, but screen readers still hear one link with a short name.',
  ],
  Spotlight: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'With touch or reduced motion the light stays at the top.',
  ],
  Sparkles: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion it stays still.',
  ],
  LampBackground: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Opens once and then rests, so it needs no pause button. With reduced motion it is simply open.',
  ],
  BeamsBackground: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion it stays still.',
  ],
  AuroraBackground: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion it stays still.',
    'Keep text at body size or larger and check its contrast if you change the colours.',
  ],
  Meteors: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion there are no meteors, so don’t rely on them for the design.',
  ],
  WavesBackground: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Comes with a pause button. With `pauseButton={false}`, offer your own through `paused`.',
    'With reduced motion it stays still.',
    'Keep text at body size or larger and check its contrast if you change the colours.',
  ],
  PatternBackground: [
    'The decoration is hidden from screen readers and lets clicks through.',
    'Nothing moves. Put small text on a plain surface, because lines behind it make it harder to read.',
  ],
  GradientBorder: [
    'The border is decoration. What is inside keeps its own role and focus ring.',
    'Turns on hover and while something inside has focus. With `animate="always"` it comes with a pause button.',
    'With reduced motion it stays still.',
  ],
  ScrollToTop: [
    'Leaves the tab order while it is hidden.',
    'Jumps instead of scrolling when someone prefers reduced motion.',
  ],
  InfiniteScroll: [
    'Always has a “load more” button, so no one has to scroll to get more.',
    'Loading and errors are announced.',
  ],
  ErrorBoundary: [
    'The fallback replaces what was there. Move focus to it if the crash follows an action.',
  ],
  SuspenseWrapper: ['The default loading state is a `Spinner`, which is announced.'],
  Portal: [
    'Moves content in the page but not in React. Tab order follows the page, so manage focus yourself, or use `Modal` or `Popover`.',
  ],
  VisuallyHidden: [
    'Hides content from view but not from screen readers. To hide it from both, use the `hidden` attribute.',
  ],
};
