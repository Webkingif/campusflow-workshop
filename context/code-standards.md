# Code standards

The rules that matter most while building. Full conventions: `.claude/skills/campusflow-code-quality/references/conventions.md`.

## Next.js and React

- This Next.js version differs from older ones. Read the relevant guide in `node_modules/next/dist/docs/` before using an API.
- Server Components by default. Put `"use client"` on the smallest component that needs it.
- Calculate values during render. Don't copy props or state into other state with `useEffect`.
- Declare every component at the top level of its file. The lint rules reject components inside components.
- Don't call `setState` directly inside `useEffect`. The lint rules reject it.
- React 19: pass `ref` as a normal prop, no `forwardRef`. Use `useId` for ids in ARIA attributes.
- Use stable ids as list keys, never the array index.
- Use `next/link` for internal links and `next/image` for images.

## TypeScript

- Strict mode. No `any`; use `unknown` and narrow it.
- No non-null `!` without a comment saying why it is safe.
- Shared domain types live in `src/types/index.ts`. Props types sit above their component as `type FooProps`.
- Validate anything read from `localStorage` before treating it as a known type.

## Naming and files

| Thing | Style | Example |
| --- | --- | --- |
| Files | `kebab-case` | `task-row.tsx` |
| Components | `PascalCase` | `TaskRow` |
| Hooks | `use-*` file, `use*` function | `use-tasks.ts`, `useTasks` |
| Imports | `@/` alias | `@/lib/utils` |

## Styling

- Tailwind utilities and the tokens in `globals.css`. No raw hex values in components.
- Merge conditional classes with `cn()` from `@/lib/utils`.
- **Write full class names.** A class built from a string, such as `` `bg-course-${n}` ``, renders nothing and gives no error. Use the `data-course` attribute for course colours.
- An unknown token also fails silently. If a colour doesn't appear, check that it is exposed in `@theme inline`.
- Reuse the shared bevel and window styles from `ui-context.md`. Don't rewrite the shadows in each component.
- Inline `style` only for values that are truly dynamic, such as a class block's position on the schedule.

## Accessibility

- Semantic HTML first, ARIA only to fill gaps.
- Every icon-only control has an `aria-label`. Decorative icons have `aria-hidden="true"`.
- Every control has hover, focus-visible, active and disabled styles, and works from the keyboard.
- Dialogs use a native `<dialog>` with `showModal()` or the adapted `animated-modal.tsx`. Focus returns to the control that opened them.
- Changes such as "Task completed" are announced in a polite live region.

## Dates

Use the helpers in `src/lib/dates.ts` (created in step 3.2), with the `en-GB` locale and 24-hour times. Pass `now` in as an argument.

## Checks

`npm run check` and `npm run build` must both pass. There is no test runner in this project, so check behaviour in a browser too.
