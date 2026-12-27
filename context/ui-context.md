# UI context

CampusFlow's look: a **90s desktop**. These are the student's own design choices, so they replace the "ink and highlighter" defaults in `docs/DESIGN_GUIDELINES.md` and in the build prompts.

**Status:** the colours, fonts and base styles are in `src/app/globals.css` and `layout.tsx`. Components are built from stage 3 onwards.

## Direction

The app is a tidy old computer desktop. The page is a grey-teal desktop, and each group of content is a window with a title bar. Controls look raised, and pressed or editable things look sunken.

- **The style helps you read the page.** Raised means you can press it. Sunken means it is selected or holds content. A navy title bar means look here first.
- **Today comes first.** "Due today" is the only group on the Today page with a navy title bar.
- **Calm about deadlines.** Overdue is clear but soft: a pale red bar, an icon and words.
- **90s look, modern behaviour.** Readable text, large touch targets, responsive layout and full keyboard support.

Don't copy a real operating system's logos, icons, wallpaper or product names. No fake cursors, scanlines, boot screens or blinking effects.

## Colours

Tokens use the `--cf-` prefix and are exposed in `@theme inline`, so `surface-muted` becomes `bg-surface-muted`.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#B9CFCC` | `#0F2423` | The desktop behind everything |
| `surface` | `#ECE8DE` | `#2B2D31` | Window frames, sidebar, bars, plain buttons |
| `field` | `#FFFFFF` | `#1A1B1E` | Sunken areas: lists, inputs, checkboxes |
| `surface-muted` | `#D9D4C7` | `#3A3D43` | Hover, selected rows, active nav item |
| `border` | `#A8A294` | `#50545C` | Dividers between rows, decorative only |
| `border-strong` | `#5F5B51` | `#9BA1AC` | Outlines of windows and controls |
| `foreground` | `#1C1B18` | `#F1EFE8` | Main text |
| `muted-foreground` | `#4A473F` | `#C0C3C9` | Secondary text |
| `primary` | `#1F2F7A` | `#B9C6FF` | Main buttons |
| `primary-hover` | `#16225C` | `#D3DBFF` | Main buttons on hover |
| `primary-foreground` | `#FFFFFF` | `#141C4A` | Text on main buttons |
| `titlebar` | `#1F2F7A` | `#33479E` | Title bar of the most important window |
| `titlebar-inactive` | `#5F5B51` | `#50545C` | All other title bars |
| `titlebar-foreground` | `#FFFFFF` | `#FFFFFF` | Text, icons and focus ring on title bars |
| `focus` | `#1F3FD0` | `#9DB2FF` | Focus ring everywhere else |
| `danger` | `#981B1B` | `#FFA198` | Overdue, delete, errors |
| `danger-soft` | `#F8DEDA` | `#4A2023` | Overdue title bar, error background |
| `warning` | `#6B4300` | `#FFC078` | High priority |
| `success` | `#14532D` | `#86DDB0` | Completed |

Keep the starter's `ink` (`#172340`) and `highlight` (`#F7C548`), which the logo and modal use. Highlight is decorative and never a text colour.

### Course colours

| Number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Light | `#1D5FC4` | `#B23A0A` | `#0B7358` | `#7A35BD` | `#A81F52` | `#855000` | `#0B6478` | `#43700D` |
| Dark | `#7FA8FF` | `#FF9C66` | `#4FD1AE` | `#C39BFF` | `#FF7FAE` | `#E8B44A` | `#5BC8E0` | `#A6D45B` |

Use them for markers, left edges and tints only, never for text. A tint is the course colour mixed into `field`: 12% in light, 22% in dark.

### Contrast

Calculated with the WCAG formula. Re-check any value you change.

| Pairs | Needed | Lowest, light | Lowest, dark |
| --- | --- | --- | --- |
| Main, muted, danger, warning and success text on `background`, `surface`, `field`, `surface-muted` | 4.5:1 | 5.13 | 5.60 |
| Text on main buttons and title bars | 4.5:1 | 6.77 | 7.60 |
| `danger` on `danger-soft` | 4.5:1 | 6.56 | 7.10 |
| Main and muted text on course tints | 4.5:1 | 7.58 | 5.84 |
| `focus` and `border-strong` on the four backgrounds | 3:1 | 4.15 | 4.19 |
| Course colours on the four backgrounds and their own tint | 3:1 | 3.56 | 4.61 |

In light mode `focus` on `titlebar` is only 1.5:1, so controls inside a title bar use a `titlebar-foreground` focus ring. The `titlebar` and `titlebar-inactive` utilities set the bar's colours and this ring together, so use them instead of `bg-titlebar`. On a pale `danger-soft` bar they use the normal `focus` ring.

The theme follows the device setting (`prefers-color-scheme`). There is no theme switch.

## Typography

| Role | Font | Use |
| --- | --- | --- |
| `font-display` | Jersey 15 | Page titles only (`h1`) |
| `font-sans` | Arimo | Everything else, title bars included |

Both are open-licence (OFL) fonts, loaded with `next/font/google`.

- **Jersey 15 has one weight, 400.** Load it with `weight: "400"` and never add `font-semibold` or `font-bold`, or the browser fakes a smeared bold.
- It looks small for its size. Use 36 px on mobile and 44 px from 1024 px, with a line height of 1.1 and no negative letter-spacing.
- Never use the pixel font below 24 px or for body text, times or form labels.
- Arimo sizes: 16 px body, 14 px details, 12 px as the smallest. Weight 500 for task titles, 700 for title bars and buttons.
- Use `tabular-nums` for times, dates and counts. Sentence case everywhere.

## Shape and depth

- **Square corners everywhere.** Set every radius token to 0, including `2xl`, which the starter's modal uses. Don't use `rounded-full`.
- **Raised** (windows, buttons): a 1 px `border-strong` outline, a light inner line on the top and left, and a dark inner line on the bottom and right.
- **Sunken** (lists, inputs, checkboxes, active nav item): a 1 px `border-strong` outline and a dark inner line on the top and left.
- Define these once as `raised` and `sunken` utilities in `globals.css`:

| Token | Light | Dark |
| --- | --- | --- |
| `bevel-light` | `rgb(255 255 255 / 0.85)` | `rgb(255 255 255 / 0.18)` |
| `bevel-dark` | `rgb(0 0 0 / 0.22)` | `rgb(0 0 0 / 0.45)` |

```css
@utility raised {
  border: 1px solid var(--cf-border-strong);
  box-shadow: inset 1px 1px 0 var(--cf-bevel-light), inset -1px -1px 0 var(--cf-bevel-dark);
}
@utility sunken {
  border: 1px solid var(--cf-border-strong);
  box-shadow: inset 1px 1px 0 var(--cf-bevel-dark);
}
```

- Only things that float (dialogs, the details panel, tooltips) get a drop shadow: hard-edged, `4px 4px 0 rgb(0 0 0 / 0.25)`. Put it on a wrapper, because it would replace the bevel on the same element.
- No gradients, blur or glow.

## The desktop canvas

- The canvas is a flat `background` colour. No wallpaper or pattern behind working screens.
- Only the page title, its one-line summary and short section headings sit directly on it. Everything else sits in a window.
- Windows stack in a normal responsive layout. They don't overlap, drag or resize.
- Don't put a window inside a window. Use a sunken area or a divider.

## Layout

| Width | Navigation | Task details |
| --- | --- | --- |
| Below 768 px | Top bar and bottom bar, floating Add button | Full-screen sheet |
| 768–1023 px | 64 px icon rail | Full-screen sheet |
| From 1024 px | 240 px sidebar | 420 px panel on the right |

- The Today list is at most about 720 px wide. From 1280 px, Next class sits in a 320 px column on the right.
- Spacing uses a 4 px base: 12–16 px inside components, 24 px between windows, 16 px page edges on mobile and 32 px on desktop.
- Check at 375, 768, 1280 and 1440 px.

## Components

| Component | Rules |
| --- | --- |
| **Window** | Raised `surface` frame with 3 px padding, a title bar, then a sunken `field` area. |
| **Title bar** | Arimo bold, title on the left, count or controls on the right. Navy for the main window, grey for others, `danger-soft` with `danger` text for Overdue. Only show buttons that work: no fake minimise or maximise. |
| **Add button, mobile bar** | `bevel-button`: a chunkier two-step bevel that inverts when pressed and stays inverted on the current page. |
| **Button** | Raised. Main actions use `primary`, others use `surface`. Pressing it makes it sunken. Disabled buttons use muted text and no bevel. |
| **Close button** | Raised square with `XMarkIcon` and an `aria-label`. |
| **Checkbox** | 20 px sunken square in a 44 px hit area. When done it shows a `success` tick. |
| **Task row** | Rows divided by `border`. Selected: `surface-muted` with a 2 px `primary` bar on the left. |
| **Course marker** | 10 px square in the course colour, always next to the course code. |
| **Class block** | Course tint with a 3 px left edge in the course colour. Normal text colour. |
| **Nav item** | Mobile: every item is a raised key, like a taskbar. Sidebar: only the active item has an edge. Active: sunken `surface-muted`, bold label, solid icon, `aria-current="page"`. |
| **Mobile Add button** | 56 px `bevel-button` square in `primary`. |
| **Input** | Sunken `field` with a visible label above. Errors use `danger` text below. |
| **Empty state** | One sentence and one action, with `illustration-empty-tasks.svg` where there is room. |

- All touch targets are at least 44 px. Focus is a 2 px solid ring with a 2 px offset.
- Colour is never the only signal. Pair it with text or an icon.
- Icons are Heroicons only. Sizes and meanings: `.claude/skills/campusflow-design/references/icons.md`.
- Use the logo files as they are, without recolouring. Use `campusflow-mark-dark.svg` or `campusflow-logo-dark.svg` in dark mode.

### Uiverse components

The student allows components from [Uiverse](https://uiverse.io/) as well as Aceternity. They are MIT licensed. When using one:

- Check that it suits the 90s desktop look, then adapt it by hand to this file's tokens, square corners and `raised` or `sunken` styles.
- It must meet the same rules as our own components: keyboard use, visible focus, 44 px targets, contrast and reduced motion.
- Swap its icons for Heroicons, and add no new packages.
- Credit the author and link the source in a comment at the top of the file, and list it in `docs/UI_RESOURCES.md`.

## Motion

Short and functional: 100–200 ms, only in response to an action. Pressing a button swaps its bevel instantly. Panels and dialogs fade or slide briefly. With `prefers-reduced-motion`, changes are instant.

## Words

Plain and friendly, in normal modern language: "Add task", "Nothing else due today." The retro style is visual, so no fake error codes or computer jokes in messages.

## Changes to the build prompts

Where a step's original text differs from this file, use these instead:

| Step | Use instead |
| --- | --- |
| 2.1, 2.2 | The colour tables above, including the added `field`, `titlebar*` and `bevel-*` tokens |
| 2.3 | Jersey 15 and Arimo. Display font on `h1` only, weight 400, no tight letter-spacing. Changes `layout.tsx` too. |
| 2.4 | All radii 0, the hard-edged shadow, the `raised` and `sunken` utilities, and the title bar focus rule |
| 2.5 | The course colours above. Tints mix with `field`. |
| 3.5, 3.6 | `surface` sidebar and bars, sunken active item instead of a pill, square Add button. The mobile bar uses `bevel-button` keys. |
| 3.7 | Square checkbox and square course marker |
| 3.8 | Each group is a window with a title bar, instead of a rounded white card |
| 3.9, 3.10 | Navy title bar on Due today, `danger-soft` on Overdue, grey on the rest |
| 3.11 | Next class is a window with a grey title bar |
| 3.12a, 3.12b | Panel and sheet are windows with a navy title bar holding the close button. The task title stays a heading in the content. |
