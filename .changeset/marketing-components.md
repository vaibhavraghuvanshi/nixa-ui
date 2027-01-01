---
'nixa-ui': minor
---

Seventeen components for landing pages, in a new Marketing section.

- Text: `TextReveal`, `Typewriter`, `FlipWords` and `TextHighlight`
- Cards: `BentoGrid`, `TiltCard`, `PinCard` and `HoverCardGrid`
- Backgrounds: `Spotlight`, `Sparkles`, `LampBackground`, `BeamsBackground`, `AuroraBackground`, `Meteors`, `WavesBackground` and `PatternBackground`
- `GradientBorder`, for cards and buttons

They respect reduced motion, rest while off screen, and have a pause button when they go on for long.

New import `nixa-ui/server`, with `getThemeScript`, `cn`, `spaceVar` and `tokens` for server components. In Next.js you no longer need a client file for the theme script.

New hooks `useInView` and `useReducedMotion`.
