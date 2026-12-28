# UI context

CampusFlow's look: **a colourful campus**. Modern, calm and playful, with a small retro wink. These are the student's own design choices, so they replace the "ink and highlighter" defaults in `docs/DESIGN_GUIDELINES.md` and in the build prompts.

**Status:** in the code. Tokens and shared styles are in `src/app/globals.css`.

## Direction

Three ideas make the app recognisable:

1. **Folders.** Each group of tasks is a coloured folder with a tab, part student binder, part desktop folder.
2. **A colour for every section.** Today is sunny yellow, Tasks sky blue, Schedule mint, Courses lilac, Settings rose. The page background and the icon in the navigation share the colour, so students know where they are.
3. **A pixel campus.** The Today page opens with a small pixel-art campus that changes with the time of day.

The retro part is limited to pixel page titles, the pixel campus and buttons that press down like keys. Everything else is modern: soft corners, plain type and lots of space.

- **Colour helps you read the page.** It says which section you're in, which group a task is in and which course it's for.
- **Calm comes from restraint.** Large areas are pale. Stronger colour is kept to tabs, tiles and small markers. One dark button colour anchors the page.
- **Kind about deadlines.** Overdue is a soft coral folder with an icon and words, never an alarm.
- **No** gradients, glow, glass effects, bevelled edges, thick black outlines, or constant movement.

## Colours

Tokens use the `--cf-` prefix and are exposed in `@theme inline`, so `surface-muted` becomes `bg-surface-muted`.

### Sections

`SectionMarker` in the app shell sets `data-section`, and `globals.css` changes `background` to match.

| Section | Icon tile | Background, light | Background, dark |
| --- | --- | --- | --- |
| Today | `sun` | `#FBF3DC` | `#1D1A14` |
| Tasks | `sky` | `#E7F1FB` | `#121B26` |
| Schedule | `mint` | `#E3F4EC` | `#101F1A` |
| Courses | `lilac` | `#F0ECFB` | `#1A1727` |
| Settings | `rose` | `#FAEAEF` | `#22161C` |

### Folders

Text on these colours is always `foreground`.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `coral` | `#FFB4A3` | `#7D3A31` | Overdue |
| `sun` | `#FFD978` | `#6A5316` | Due today |
| `sky` | `#A9D3F7` | `#2C5279` | This week, and the default |
| `lilac` | `#CBBDF5` | `#4E4382` | Later |
| `mint` | `#9FE0C6` | `#1F5E4B` | Completed |
| `rose` | `#F6B8CA` | `#733C53` | Spare |

### Everything else

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `surface` | `#FFFFFF` | `#262935` | Cards, sidebar, bars, lists, inputs |
| `surface-muted` | `#F1F2F8` | `#333746` | Hover and selected rows |
| `surface-done` | `#E6E8F1` | `#1D202A` | Completed task rows |
| `border` | `#DDDFEB` | `#434858` | Dividers, decorative only |
| `border-strong` | `#767C9C` | `#959BB4` | Outlines of checkboxes and inputs |
| `foreground` | `#1F2440` | `#F2F1F8` | Main text |
| `muted-foreground` | `#51567A` | `#BFC3D6` | Secondary text |
| `primary` | `#2D3480` | `#C5CEFF` | Main buttons |
| `primary-hover` | `#232968` | `#DCE2FF` | Main buttons on hover |
| `primary-foreground` | `#FFFFFF` | `#1B2050` | Text on main buttons |
| `primary-edge` | `#171B45` | `#7F8CCB` | Lower edge of `key-button` |
| `focus` | `#2F4BD8` | `#AEBEFF` | Focus ring |
| `danger` | `#A82A22` | `#FFA79B` | Overdue text, delete, errors |
| `danger-soft` | `#FDE9E5` | `#4A2523` | Error backgrounds |
| `warning` | `#7A4B00` | `#FFC680` | High priority |
| `success` | `#1B6B4A` | `#86DDB4` | Completed |
| `success-foreground` | `#FFFFFF` | `#1D1F29` | Tick on `success` |

Keep the starter's `ink` and `highlight`, which the logo and modal use. Highlight is decorative and never a text colour.

### Course colours

| Number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Light | `#1D5FC4` | `#B23A0A` | `#0B7358` | `#7A35BD` | `#A81F52` | `#855000` | `#0B6478` | `#43700D` |
| Dark | `#7FA8FF` | `#FF9C66` | `#4FD1AE` | `#C39BFF` | `#FF7FAE` | `#E8B44A` | `#5BC8E0` | `#A6D45B` |

Use them for dots, left edges and tints only, never for text. Set `data-course`, then use `course-dot`, `course-border` or `course-tint`. A tint is the course colour mixed into `surface`: 12% in light, 22% in dark.

### Contrast

Calculated with the WCAG formula. "Backgrounds" means all five section backgrounds, `surface` and `surface-muted`. On `surface-done`, text is at least 5.29:1 and the focus ring 5.51:1. Re-check any value you change.

| Pairs | Needed | Lowest, light | Lowest, dark |
| --- | --- | --- | --- |
| Main text on backgrounds and folder colours | 4.5:1 | 8.77 | 6.54 |
| Muted, danger, warning and success text on backgrounds | 4.5:1 | 5.57 | 6.34 |
| Text on main buttons | 4.5:1 | 10.97 | 9.97 |
| Main and muted text on course tints | 4.5:1 | 5.80 | 4.96 |
| `border-strong` on backgrounds | 3:1 | 3.52 | 4.29 |
| `focus` on backgrounds and folder colours | 3:1 | 3.89 | 4.06 |
| Course colours on backgrounds and their own tint | 3:1 | 4.90 | 4.06 |

The theme follows the device setting (`prefers-color-scheme`). There is no theme switch.

## Typography

| Role | Font | Use |
| --- | --- | --- |
| `font-display` | Jersey 15 | Page titles only (`h1`) |
| `font-sans` | Rubik | Everything else |

Both are open-licence (OFL) fonts, loaded with `next/font/google`. Rubik's slightly squared curves sit well next to the pixel font.

- **Jersey 15 has one weight, 400.** Never add `font-semibold` or `font-bold`, or the browser fakes a smeared bold. `h1` is styled in `globals.css`: 36 px, and 44 px from 1024 px.
- Never use the pixel font below 24 px, or for body text, times or labels.
- Rubik sizes: 20 px section headings, 16 px body, 14 px details, 12 px as the smallest. Weight 500 for task titles and buttons, 600 for section headings, folder tabs, the brand name and the active nav item.
- Use `tabular-nums` for times, dates and counts. Sentence case everywhere.

## Shape and depth

- Radius: `sm` 6 px for checkboxes, `md` 10 px for buttons and icon tiles, `lg` 14 px for lists and nav items, `xl` 20 px for folders and the campus scene. Pills are for course chips, counts and the mobile nav highlight.
- Separate areas with colour and space, not outlines. Only controls that need one, such as checkboxes and inputs, get a `border-strong` outline.
- `shadow-overlay` is for things that float: dialogs, the details panel, tooltips and the mobile Add button.

## Layout

| Width | Navigation | Task details |
| --- | --- | --- |
| Below 768 px | Top bar and bottom bar, floating Add button | Full-screen sheet |
| 768–1023 px | 64 px icon rail | Full-screen sheet |
| From 1024 px | 240 px sidebar, or the 64 px rail when collapsed | 420 px panel on the right |

- The Today list is at most about 720 px wide. From 1280 px, Next class sits in a 320 px column on the right.
- Spacing uses a 4 px base: 12–16 px inside components, 24 px between folders, 16 px page edges on mobile and 32 px on desktop.
- Check at 375, 768, 1280 and 1440 px.

## Components

| Component | Rules |
| --- | --- |
| **Folder** (`TaskGroup`) | A tab with the title and a count pill (open tasks only, except in Completed today), then a coloured body with a white list inside. Set the colour with `tone`. With `collapsible`, the whole tab is a button with a chevron, and a closed folder keeps a thin coloured edge. |
| **Campus scene** (`CampusScene`) | Pixel art for the Today page: morning before 12, afternoon before 18, then evening. Decorative, still, and hidden from screen readers. Use it once. |
| **Main button** | `key-button`: solid `primary` with a darker lower edge that presses down. One per screen area. |
| **Other buttons** | `surface` or transparent, `md` radius, `surface-muted` on hover. No edge. |
| **Checkbox** | 20 px rounded square in a 44 px hit area. When done it fills with `success` and shows a tick. |
| **Task row** | Rows divided by `border`. The whole row except the checkbox opens the details, and a second click closes them. Selected: `surface-muted` with a 2 px `primary` bar on the left. Completed: `surface-done` with a line through the title, in the same place until the student leaves the page. |
| **Task details** (`TaskDetails`) | Course name chip, title, "Mark complete" or "Reopen", then Edit and Delete, label and value list, notes, then subtasks (`SubtaskList`). The title takes focus, and the close button is the next Tab stop. |
| **Course chip** | Pill in the course tint with a dot and the course code. Without a course it is grey and says "No course". |
| **Class block** | Course tint with a 3 px left edge in the course colour. Normal text colour. |
| **Week grid** (`WeekGrid`) | `surface` card, 80 px for each hour, `border` lines. Today has a `mint` heading with the word "Today" and a `surface-muted` column. Columns are at least 112 px, then the grid scrolls sideways. A 2 px `primary` line with a dot marks the current time. |
| **Icon rail tooltip** (`useRailTooltip`) | Names the control under the mouse or with keyboard focus, to the right of the rail. `surface` with a `border-strong` outline and `shadow-overlay`. Escape hides it. |
| **Course section** (`CourseSection`) | `surface` card with a 3 px left edge in the course colour. Title, code chip and "Add task", then weekly classes and next class side by side from 34 rem, then a `lilac` folder with the open tasks. |
| **Day agenda** (`DayPicker`, `DayAgenda`) | Below 768 px, instead of the week grid. Seven day buttons, `primary` when selected, with a dot for today. Below, a `surface` card with class blocks and deadlines in time order. |
| **Deadline** (`DeadlineButton`) | 44 px high, `surface` with a 1 px outline in the course colour (`course-outline`). Clock icon (a flag means high priority), time and title; when overdue, the warning icon and "Overdue" in `danger`. Shares the column with a class at the same time. |
| **Nav item** | Icon on a tile in its section colour. Active: section background, semibold label, solid icon, `aria-current="page"`. On mobile the tile colour shows only on the active item. |
| **Input** | `surface` with a `border-strong` outline and a visible label above. Errors use a `danger` outline, with an icon and `danger` text below. Optional fields say "(optional)". Use `Select` and `controlStyles` from `src/components/ui/select.tsx`. Errors appear after the first attempt to save and go away once fixed. |
| **Form dialog** (`TaskFormDialog`) | Full screen below 768 px, then a centred `xl` card up to 512 px wide over an `ink` backdrop at 50%. Escape, the close button and Cancel discard it. A click outside does nothing. |
| **Confirm dialog** (`DeleteTaskDialog`) | Centred `xl` card up to 384 px wide on every screen. Names what will be deleted. Cancel has focus, and the Delete button is solid `danger` with `surface` text. |
| **Filter bar** (`TaskFilterBar`) | `surface` card with labelled selects: four in a row, two by two or stacked, depending on its own width. |
| **Subtask list** (`SubtaskList`) | Checkbox and name, struck through when done, with a bin button on the right. Deletes without asking. Below it, a labelled field with an Add button. |
| **Notice** (`StorageNotice`) | `surface` card with a `border-strong` outline and `shadow-overlay`, so it stands out from the lists, a `danger` icon, one or two sentences and a Dismiss button. At the bottom of the page area, above the Add button on phones. It never blocks the page. |
| **Empty state** | One friendly sentence in a dashed box. |

- All touch targets are at least 44 px. Focus is a 2 px solid ring with a 2 px offset.
- Colour is never the only signal. Pair it with text or an icon.
- High-contrast mode (`forced-colors`) removes backgrounds, gradients and shadows. Anything that only they show needs a `forced-colors:` style with system colours, such as `Highlight` for what is selected.
- Icons are Heroicons only. Sizes and meanings: `.claude/skills/campusflow-design/references/icons.md`.
- Use the logo files as they are, without recolouring. Use the `-dark` versions in dark mode.

### Uiverse components

The student allows components from [Uiverse](https://uiverse.io/) as well as Aceternity. They are MIT licensed. When using one:

- Check that it suits this design, then adapt it by hand to this file's tokens and shapes.
- It must meet the same rules as our own components: keyboard use, visible focus, 44 px targets, contrast and reduced motion.
- Swap its icons for Heroicons, and add no new packages.
- Credit the author and link the source in a comment beside the code, and list it in `docs/UI_RESOURCES.md`.

## Motion

Short and functional: 100–200 ms, only in response to an action. Buttons press down, the background fades between sections, and panels and dialogs fade or slide briefly. Completing a task is the one longer moment, about 400 ms: the checkbox pops while its tick is drawn, then the row darkens and the line crosses the title. With `prefers-reduced-motion`, changes are instant.

## Words

Plain and friendly: "Add task", "Nothing else due today."

## Changes to the build prompts

Where a step's original text differs from this file, use these instead:

| Step | Use instead |
| --- | --- |
| 2.1–2.5 | Done, with the values in this file |
| 3.5, 3.6 | Icon tiles in section colours, a square Add button with soft corners |
| 3.7 | Rounded-square checkbox, course chip instead of a bare dot |
| 3.8 | A coloured folder instead of a white card |
| 3.9 | Campus scene above the date. Overdue is `coral` and Due today is `sun`. |
| 3.10 | Day folders are `sky`. Completed today is `mint`. |
| 3.11 | Next class is a `surface` card with `xl` corners and class blocks inside |
| 3.12a, 3.12b | `surface` panel with `xl` corners and `shadow-overlay`. The sheet fills the screen. |
| 4.7 | Overdue is `coral`, Today `sun`, Next 7 days `sky`, Later `lilac` and Completed `mint` |
