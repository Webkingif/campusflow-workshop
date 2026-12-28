# Architecture context

How the app is structured and the rules that must stay true. Versions and rationale: `docs/TECH_STACK.md`.

Files marked *planned* don't exist yet. The step that creates each one is in brackets.

## Stack

Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 5 strict, Tailwind CSS 4.3, `motion` 15, Heroicons 2. npm only. `cacheComponents` and `partialPrefetching` are on in `next.config.ts`.

Everything runs in the browser. Pages are prerendered, and there is no server-side data.

## Structure

| Path | Holds | May import from |
| --- | --- | --- |
| `src/types/` | Domain types: `Course`, `Task`, `ClassSession` | nothing |
| `src/lib/` | Pure helpers, sample data and the task store. No React. | `types` |
| `src/hooks/` | Reusable client hooks, and the task details context (`use-task-details.tsx`) | `lib`, `types` |
| `src/components/ui/` | Design primitives. No task or course logic. | `lib/utils`, `hooks` |
| `src/components/<feature>/` | Feature components: `app-shell`, `courses`, `schedule`, `tasks` and `today` now, others *planned* | `ui`, `hooks`, `lib`, `types` |
| `src/app/` | Routes, layout, metadata, `globals.css` | everything above |

Follow the last column when importing. `lib` never imports from `components`.

## Routes

| Route | Page | Built in |
| --- | --- | --- |
| `/` | Today | 3.9–3.11 |
| `/tasks` | All tasks, filters | 4.7 |
| `/schedule` | Weekly schedule | full (4.8a–c): week grid from 768 px, one day at a time below |
| `/courses` | Courses | full (4.9) |
| `/settings` | Settings | placeholder now |

## Data model

- **Course**: `id`, `code`, `title`, `color` (1 to 8)
- **Task**: `id`, `title`, `courseId` (or null), `due` (ISO string), `priority` (`low`, `medium`, `high`), `notes`, `subtasks`, `completedAt` (ISO string or null)
- **ClassSession**: `id`, `courseId`, `weekday` (1 = Monday to 7 = Sunday), `start`, `end` (`HH:MM`), `location`, `kind` (`lecture`, `lab`, `tutorial`)

Courses and class sessions are fixed sample data in `src/lib/sample-data.ts`. Only tasks change.

Overdue, today, progress and counts are calculated from tasks when needed, never stored.

## State

| State | Lives in | Read with |
| --- | --- | --- |
| Tasks | `src/lib/task-store.ts` | `useSyncExternalStore`, through `src/hooks/use-tasks.ts` |
| Tasks completed during this page visit (`keptIds`) | The task store. A page with task lists calls `releaseKeptTasks` when it is hidden. | `useTasks` |
| Selected task | UI context in the app shell | `useTaskDetails` |
| The open dialog: add, edit or delete | The same UI context. Open one with `openDialog({ type: "add" }, trigger)`. `TaskDialogs` renders it. | `useTaskDetails` |
| Filters and sorting on `/tasks` | `TasksView`. They survive visiting another page, but not a reload. | `useState` |
| Week, weekend and day choice on `/schedule` | `ScheduleView`. They survive visiting another page, but not a reload. | `useState` |
| Collapsed sidebar | `Sidebar`. It survives visiting another page, but not a reload. | `useState` |
| Current time | `useClock`, updated every minute while the page is visible. Also used for the next class on `/courses`. Task lists use the store's `now`. | module store with `useSyncExternalStore` |
| Form fields, toggles | The component that owns them | `useState` |

Components change tasks only through store actions such as `setTaskDone`. They never edit the task list directly.

## Storage

Tasks are saved in the browser with `localStorage`:

- Key `campusflow:v1`, value `{ version: 1, tasks: [...] }`
- Written after every change. The first visit saves the sample tasks.
- Validated on load. If the data is corrupt or storage is unavailable, use the sample tasks and show a non-blocking notice.
- Corrupt data is not overwritten until the user makes a change.

- One bad task makes the whole list count as damaged, so no task goes missing silently.
- If a later save fails, the change stays on screen and a notice says so. `StorageNotice` in the app shell shows every notice.
- Open tabs stay in step. `changeTasks` reads the saved tasks again before each change, so a tab never overwrites what another one saved, and `watchSavedTasks` shows changes from other tabs. After a failed save, a tab keeps its own newer tasks until saving works again, and then replaces the saved ones.

Only `src/lib/task-storage.ts` touches `localStorage`, and only the task store uses it. Actions change tasks with `changeTasks`, which saves them.

Changes go through functions exported by the task store, such as `setTaskDone(id, done)`. They announce themselves with `announceChange()`, which adds a sentence if saving failed, except `addTask`, `updateTask` and `deleteTask`, which their dialogs announce once they have closed. Each modal dialog needs its own `<LiveRegion />`, because it hides the one in the app shell.

## Invariants

1. No backend, database, API routes, server actions or authentication.
2. Never call `new Date()` or `Date.now()` during render or at module level. `cacheComponents` rejects it during prerendering. Pure helpers take `now` as an argument.
3. The store's server snapshot is the constant `{ status: "loading" }`. Every page that reads tasks handles the loading state.
4. Visited pages stay mounted but hidden. Anything that must reset on leaving a page is cleared in a `useLayoutEffect` cleanup, not on mount.
5. There is one `<main id="main">`, in the app shell. Pages don't render their own.
6. Task details and the task dialogs render in the app shell, so any page can open them with `useTaskDetails()`. All of them close when the route changes.
7. Form values are checked by `validateTaskForm` in `src/lib/task-form.ts` before they reach the store.
8. No new dependency without a pinned version and a reason in `docs/TECH_STACK.md`.
