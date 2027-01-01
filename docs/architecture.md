# Architecture

One repository, one published package, three things built from the same source.

| Part               | Lives in                                       | Built with                        | Ends up at                             |
| ------------------ | ---------------------------------------------- | --------------------------------- | -------------------------------------- |
| Package            | `src/components`, `src/hooks`, `src/tokens`    | tsup                              | npm, as `nixa-ui`                      |
| Workshop and tests | `.storybook`, `*.stories.tsx`, `src/__tests__` | Storybook, Vitest                 | `/storybook/`, not indexed             |
| Website and docs   | `site`, `src/docs`                             | Next.js, exported as static files | [nixa-ui.com](https://www.nixa-ui.com) |

## Where a component page comes from

Nothing about a component is written twice:

| On the page                     | Source                                |
| ------------------------------- | ------------------------------------- |
| Live examples and their code    | `Name.stories.tsx`                    |
| Properties                      | Types and comments in `Name.types.ts` |
| Description, related components | `src/docs/catalog.ts`                 |
| Accessibility notes             | `src/docs/accessibility.ts`           |

`site/scripts/generate.ts` reads these and writes `site/.generated/`, which is not committed. It stops the build when a prop has no description. With `--check` it also typechecks every code sample against the package, so an example cannot show an API that does not exist.

The previews import the components from `src`, the same files that go to npm. Each page loads only the stories it shows.

The guides are the MDX files in `src/docs`. Storybook and the website both render them.

## Tests

| Command                  | Covers                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `npm test`               | Logic and markup, in jsdom                                                                                                |
| `npm run test:storybook` | Every story in Chromium in both themes with axe, plus keyboard, focus and small-screen tests from `src/__tests__/stories` |
| `npm run build`          | The package as an app would install it                                                                                    |
| `npm run check:next`     | The built package in a real Next.js app: both routers, both themes, hydration                                             |
| `npm run check:site`     | Every built page: script errors, links, metadata, accessibility, sideways scrolling                                       |

Comparing screenshots is ready but off. To turn it on, create a [Chromatic](https://www.chromatic.com) project and save its token as the `CHROMATIC_PROJECT_TOKEN` secret of the repository.

## From a change to a release

| When             | What runs                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| A pull request   | `ci.yml`: lint, types, tests, package build, every story in both themes, every page of the website |
| A push to `main` | `release.yml`: the same checks first, then npm and the live website                                |

Once the checks pass on `main`:

- **npm:** changesets waiting in `.changeset/` go into a release pull request. Merging that one publishes the version, and the run confirms it is on npm.
- **Website:** Vercel deploys `main` on its own. The run waits for it, then checks every live page with `npm run check:live`.

Vercel does not wait for the checks unless told to. In the Vercel project, under Settings, Build and Deployment, Deployment Checks, add the GitHub check that ends in **All checks passed**.

Publishing needs either npm's Trusted Publisher, set to `release.yml`, or a token in the `NPM` secret that may bypass two-factor authentication.

## Decisions

- **Next.js for the docs, not Storybook.** Storybook draws its pages with JavaScript, so search engines saw an empty page. Next.js writes finished HTML.
- **Static files, no server.** Nothing on the site changes per visitor, so it can be hosted anywhere.
- **No monorepo.** There is one package to publish. Workspaces would add tooling to the release without splitting anything that needs it. Think again when a second package appears, such as a CLI or an icon set.
- **Website packages are dev dependencies.** People who install `nixa-ui` never download them.
