# 13. Best UX Practices for a Design System Documentation Site

## 13.1 Core principles

1. **Never make the user choose between "read" and "try."** Every code example sits next to (or directly produces) a live, editable preview — never a static screenshot standing in for a real component.
2. **Answer "how do I copy this" in under one click.** Every code block, import statement, and install command has a visible copy button — no select-and-Ctrl+C required.
3. **Search is the primary navigation, browsing is secondary.** The sidebar exists for orientation and discovery; power users should be able to do everything from `⌘K` without ever touching the mouse.
4. **Consistency of page shape beats cleverness per-page.** Every component page has the exact same section order (§4.1) — users build muscle memory for "props are always after examples," so they stop reading and start scanning.
5. **Show state, don't just describe it.** Disabled/loading/error/hover states are rendered live (§4.1 States grid), not just listed as prop names in a table.
6. **Dark mode is a first-class citizen, not an afterthought toggle.** Every preview, every screenshot pair, every color table shows both themes side by side by default.
7. **Never let documentation drift from source.** Props tables, bundle sizes, stats, and CSS variable tables are generated from code/build output (§12.4), not hand-typed.
8. **Respect motion sensitivity and keyboard-only users by default**, not as a "nice to have" pass at the end (§8.4, §10.8).
9. **Progressive disclosure over walls of text.** Tabs (§4.1) and collapsible sections keep the initial view scannable; power-user depth (full props/a11y detail) is one click away, not pre-expanded.
10. **The homepage sells the library in 10 seconds, the docs teach it in 10 minutes, the API reference answers a question in 10 seconds.** Three different reading speeds, three different page types — don't force one page shape to do all three jobs.

## 13.2 Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| Show a live, themeable preview for every example | Ship a static PNG of a component as "documentation" |
| Keep prop tables auto-generated from TypeScript | Hand-maintain prop tables that drift from the actual API |
| Use one icon set, one motion language, one spacing scale everywhere | Mix icon styles or introduce one-off animation curves per page |
| Let `⌘K` search props, tokens, and hooks, not just page titles | Limit search to page-level titles only |
| Badge components with real status (Stable/Beta/Deprecated) computed from source | Leave every component looking equally "finished" regardless of maturity |
| Gate premium components with a clear, non-broken preview + CTA | Hide premium docs entirely, forcing a support ticket to see what you're paying for |
| Test every interactive doc widget (palette, tabs, toggle) with keyboard only | Ship hover-only interactions with no keyboard equivalent |
| Version the docs alongside the package | Let old doc URLs silently start describing a newer, breaking API |

## 13.3 Content quality bar (writing style)

- Lead every page/section with the **answer**, then the explanation — never bury the "how" under three paragraphs of "why."
- One idea per paragraph, 2–4 sentences max in prose sections; anything longer becomes a list or table.
- Every code sample is copy-paste runnable as-is (real imports, no `// ...` in the critical path) — truncation only allowed in "full example" appendices, never in the primary Usage section.
- Use second person ("you'll pass a `variant` prop") and present tense; avoid passive voice in instructions.
- Warnings/breaking changes always state the **version range** they apply to (§5.5 rule 5) so readers on older versions aren't alarmed by future-facing notices.

## 13.4 Performance as UX

- Static-first: the whole portal is a statically built Storybook/Next export — no client-side data fetching blocking first paint.
- Search index and stats are pre-built JSON, loaded lazily only when the palette opens (not in the critical render path of every page).
- Code blocks use a lightweight syntax highlighter (Shiki, pre-rendered at build time) rather than a client-side highlighting library, keeping component pages fast even with dozens of examples.
- Images (avatars, OG previews) lazy-loaded and served in modern formats; the theme preview strip uses real DOM components, not video/gif.

## 13.5 Success metrics to track post-launch

- Time-to-first-copy (how fast a new visitor copies their first code snippet).
- ⌘K adoption rate vs. sidebar-only navigation.
- Bounce rate on component pages with `Needs review` a11y status (signal to prioritize audits).
- "Improve this page" click-through rate (signals unclear docs worth revisiting).
