# 1. Information Architecture & Navigation Flow

## 1.1 Sidebar tree (authoritative)

Storybook story IDs are shown in `kebab-case` since they double as the URL/search index keys.

```
🏠 Overview                                overview/*
├─ Welcome                                 overview/welcome
├─ Getting Started                         overview/getting-started
├─ Installation                            overview/installation
├─ Quick Start                             overview/quick-start
├─ Project Structure                       overview/project-structure
├─ Contributing                            overview/contributing
├─ Changelog                               overview/changelog
├─ Roadmap                                 overview/roadmap
└─ FAQ                                     overview/faq

🎨 Foundations                             foundations/*
├─ Colors                                  foundations/colors
├─ Typography                              foundations/typography
├─ Spacing                                 foundations/spacing
├─ Border Radius                           foundations/border-radius
├─ Shadows                                 foundations/shadows
├─ Motion                                  foundations/motion
├─ Icons                                   foundations/icons
├─ Accessibility                           foundations/accessibility
├─ Design Tokens                           foundations/design-tokens
├─ CSS Variables                           foundations/css-variables
├─ Tailwind Integration                    foundations/tailwind-integration
└─ Theme System                            foundations/theme-system

🧩 Components                              components/*
├─ Foundation (11)                         components/foundation/*
│  Box · Flex · Grid · Stack · Spacer · Divider · Container · Text · Heading · Link · Icon
├─ Buttons (5)                             components/buttons/*
│  Button · IconButton · ToggleButton · LoadingButton · LinkButton
├─ Forms (17)                              components/forms/*
│  Input · PasswordInput · EmailInput · NumberInput · SearchInput · Textarea ·
│  Checkbox · Radio · RadioGroup · Switch · Select · MultiSelect · Autocomplete ·
│  OTPInput · FileUpload · Label · HelperText · ErrorMessage
├─ Navigation (8)                          components/navigation/*
│  Navbar · Sidebar · Breadcrumb · Tabs · Pagination · Menu · Dropdown · Drawer
├─ Display (13)                            components/display/*
│  Card · Avatar · Badge · Chip · Tag · Tooltip · Accordion · Collapse ·
│  ProgressBar · CircularProgress · Skeleton · EmptyState · Timeline
├─ Feedback (6 concepts / 10 exports)      components/feedback/*
│  Alert · Toast (ToastProvider, useToast) · Snackbar (SnackbarProvider, useSnackbar) ·
│  Modal · Dialog · Spinner
├─ Data (6)                                components/data/*
│  Table · DataTable · List · TreeView · Calendar · KanbanBoard
└─ Utilities (7)                           components/utilities/*
   ThemeSwitcher · LanguageSwitcher · ScrollToTop · InfiniteScroll ·
   ErrorBoundary · SuspenseWrapper · Portal

🪝 Hooks                                   hooks/*
├─ useMediaQuery                           hooks/use-media-query
└─ useTheme                                hooks/use-theme

🛠 Helpers                                 helpers/*
├─ cn                                      helpers/cn
├─ tokens                                  helpers/tokens
└─ spaceVar                                helpers/space-var

📚 Patterns                                patterns/*
├─ Forms                                   patterns/forms
├─ Responsive Layout                       patterns/responsive-layout
├─ Dashboard Layout                        patterns/dashboard-layout
├─ Navigation                              patterns/navigation
├─ Loading States                          patterns/loading-states
├─ Error States                            patterns/error-states
├─ Empty States                            patterns/empty-states
├─ Accessibility                           patterns/accessibility
├─ Theming                                 patterns/theming
├─ Responsive Design                       patterns/responsive-design
└─ Composition                             patterns/composition
```

**Storybook config mapping** — each top group is a Storybook "category" produced via story `title` prefixes, ordered explicitly in `.storybook/main.ts` via `storySort`:

```ts
// .storybook/preview.ts (excerpt)
export const parameters = {
  options: {
    storySort: {
      order: [
        'Overview', ['Welcome', 'Getting Started', 'Installation', 'Quick Start', 'Project Structure', 'Contributing', 'Changelog', 'Roadmap', 'FAQ'],
        'Foundations', ['Colors', 'Typography', 'Spacing', 'Border Radius', 'Shadows', 'Motion', 'Icons', 'Accessibility', 'Design Tokens', 'CSS Variables', 'Tailwind Integration', 'Theme System'],
        'Components', ['Foundation', 'Buttons', 'Forms', 'Navigation', 'Display', 'Feedback', 'Data', 'Utilities'],
        'Hooks',
        'Helpers',
        'Patterns',
      ],
    },
  },
};
```

## 1.2 Navigation flow

```
Homepage (Dashboard)
  │
  ├─▶ ⌘K Command Palette ──▶ any doc / component / prop / token (instant)
  │
  ├─▶ "Get Started" CTA ──▶ Overview / Installation ──▶ Quick Start ──▶ first Component page
  │
  ├─▶ Statistic card click ──▶ filtered Components index (e.g. "17 Form Components" → Forms group)
  │
  ├─▶ Popular Components list ──▶ Component page (deep link to Playground tab)
  │
  └─▶ Sidebar ──▶ Category ──▶ Component ──▶ Tab (Overview / Props / Examples / A11y / Tokens)
```

**Cross-linking rules** (applied everywhere, enforced by lint rule on MDX):
1. Every component's **Related Components** section links both ways (if A links to B, B links to A).
2. Every prop that accepts a token-driven value links to `foundations/design-tokens#<token-group>`.
3. Every "Composition" example that combines components links to each component used.
4. Every pattern page links to the 3–6 components it composes.

## 1.3 URL scheme

Storybook auto-derives URLs from titles; we standardize on:

```
/?path=/docs/overview-welcome--docs
/?path=/docs/components-buttons-button--docs
/?path=/story/components-buttons-button--playground
/?path=/docs/foundations-design-tokens--docs
```

A thin Next.js "docs shell" (optional Phase 2, see §12) can later proxy these into pretty URLs:

```
/docs/overview/welcome
/docs/components/buttons/button
/docs/components/buttons/button/playground
/docs/foundations/design-tokens
```

## 1.4 Content ownership matrix

| Section | Primary author | Reviewed by |
|---|---|---|
| Overview | DX/Docs lead | Eng lead |
| Foundations | Design system architect | Design + a11y |
| Components | Component author | Design system architect |
| Hooks/Helpers | Component author | Eng lead |
| Patterns | Design system architect | Product design |
