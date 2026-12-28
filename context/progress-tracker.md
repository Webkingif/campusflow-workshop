# Progress tracker

Update this after each meaningful change. Steps refer to `prompts/BUILD_PROMPTS.md`.

## Now

- **Phase:** stage 4 is finished, stage 5 is next.
- **Next step:** stage 6 (deploy and submit). Four Should fix items from the 5.1 review are open (see Known issues).

## Stages

| Stage | Steps | Status |
| --- | --- | --- |
| Context files | | Done |
| 1. Understand the starter | 1.1–1.2 | Done |
| 2. Personalise the design | 2.1–2.5 | Done |
| 3. Build the Today screen | 3.1–3.12b | Done |
| 4. Add a chosen feature | 4.1–4.10 | Done |
| 5. Review, debug, verify | 5.1–5.3 | Done |
| 6. Deploy and submit | 6.1–6.2 | Not started |

## Completed

| Date | Step | What changed | Checked |
| --- | --- | --- | --- |
| 2026-12-27 | Setup | Wrote the six files in `context/` | Palette contrast calculated. Look tried in a throwaway mock, light and dark. |
| 2026-12-27 | 1.1–1.2 | Read-only steps, no changes | |
| 2026-12-27 | 2.1 | Light theme colour tokens in `globals.css` | `check` and `build` pass. Contrast calculated. Starter page viewed. |
| 2026-12-27 | 2.2 | Dark theme colour tokens in `globals.css` | `check` and `build` pass. Contrast calculated. Starter page viewed in both themes. |
| 2026-12-27 | 2.3 | Jersey 15 for `h1`, Arimo for everything else | `check` and `build` pass. Fonts, sizes and weights confirmed in the browser at 375 and 1280 px. |
| 2026-12-27 | 2.4 | Square corners, `raised`, `sunken` and `titlebar` utilities, overlay shadow, focus ring | `check` and `build` pass. Styles, pressed state and focus rings confirmed on a throwaway page in both themes. |
| 2026-12-27 | 2.5 | Eight course colours, `data-course` rules, `course-dot`, `course-border` and `course-tint` utilities | `check` and `build` pass. Contrast calculated and rendered colours confirmed on a throwaway page in both themes. |
| 2026-12-27 | 3.1 | Types in `src/types/index.ts`, sample courses, classes and tasks in `src/lib/sample-data.ts` | `check` and `build` pass. Task groups confirmed for 42 dates and times in four time zones. |
| 2026-12-27 | 3.2 | Date helpers in `src/lib/dates.ts`, `groupTasks` and `subtaskProgress` in `src/lib/tasks.ts` | `check` and `build` pass. Labels and groups confirmed for every day of two years in five time zones. |
| 2026-12-27 | 3.3 | Task store in `src/lib/task-store.ts`, `useTasks` hook in `src/hooks/use-tasks.ts` | `check` and `build` pass. On throwaway pages: prerendered as loading, ready in the browser, same data after moving between pages, no console errors. |
| 2026-12-27 | 3.4 | App shell with skip link and `<main>`, placeholder pages for Tasks, Schedule, Courses and Settings, page titles | `check` and `build` pass. All five routes checked in the browser at 375 px: title, one `<main>`, one `h1`, skip link, no console errors. |
| 2026-12-27 | 3.5 | Sidebar from 768 px, shared nav items in `nav-items.ts`. "Add task" does nothing until 4.3. | `check` and `build` pass. Widths, links, active state and tab order checked in the browser at 767 to 1440 px, no console errors. |
| 2026-12-27 | 3.6 | Mobile top bar, bottom bar and floating Add button in `mobile-nav.tsx`, shared `brand.tsx`, `viewportFit: "cover"`. Add does nothing until 4.3. | `check` and `build` pass. Checked in the browser at 320 to 1280 px, including a simulated 34 px bottom safe area. Not tried on a real phone. |
| 2026-12-27 | 3.7 | `TaskRow` in `src/components/tasks/task-row.tsx`. Its checkbox does nothing until 4.1. | `check` and `build` pass. All 12 sample tasks viewed on a throwaway page at 320, 375 and 1280 px, plus dark at 1280 px. |
| 2026-12-27 | 3.6 again | Mobile navigation and Add buttons restyled with a retro button adapted from Uiverse | `check` and `build` pass. The 3.6 and 3.5 browser checks were run again, plus the pressed state. |
| 2026-12-27 | 3.8 | `TaskGroup` in `src/components/tasks/task-group.tsx`, with `main`, `default` and `danger` title bars | `check` and `build` pass. Headings, counts and both empty cases checked on a throwaway page at 375 and 1280 px, plus dark at 1280 px. |
| 2026-12-27 | Redesign | New "colourful campus" look applied to everything built so far: colours, Rubik font, folders, section colours, navigation, `key-button`, `CampusScene` (used from 3.9) | `check` and `build` pass. Contrast recalculated. The 3.5 and 3.6 browser checks were run again, and a throwaway Today page viewed in both themes. |
| 2026-12-27 | 3.9 | Today page: `TodayView` and `TodaySkeleton` in `src/components/today/`, `getDayPeriod` and `summariseToday` helpers. Replaces the starter content. | `check` and `build` pass. Viewed at 320 to 1440 px, in both themes, at six times of day, plus the loading state. No console errors. |
| 2026-12-27 | 3.10 | "This week" by day and a collapsible "Completed today" on the Today page. `groupByDay` and `formatShortDate` helpers, `collapsible` and `timeOnly` options on `TaskGroup`. | `check` and `build` pass. Headings, days, and opening and closing by mouse, Enter and Space checked in the browser at 320 to 1440 px, in both themes. No console errors. |
| 2026-12-27 | 3.11 | `NextClassCard` and `TodayLayout` in `src/components/today/`, `getNextSessions` in `src/lib/schedule.ts`, `formatDay` split out of `formatDue`. | `check` and `build` pass. Next classes confirmed for every 15 minutes of eight weeks in four time zones, and due labels are unchanged. Position, link and both themes checked in the browser at 320 to 1440 px. No console errors. |
| 2026-12-27 | 3.12a | Task details panel from 1024 px: `TaskDetails`, `TaskDetailsPanel`, `MainContent`, and the shared selection in `src/hooks/use-task-details.tsx`. | `check` and `build` pass. Opening, switching, closing, focus and route changes checked by keyboard and mouse at 1024, 1280 (dark) and 1440 px. No overlap or console errors. |
| 2026-12-27 | 3.12b | Full-screen `TaskDetailsSheet` below 1024 px, using a native `<dialog>`. `SelectedTaskDetails` picks the panel or the sheet with the new `useMediaQuery` hook. | `check` and `build` pass. Opening, closing, focus, scroll position, resizing and going back or forward checked at 320, 375, 768 and 1023 px, in both themes and in development mode. The 3.12a checks were run again. Not tried on a real phone. |
| 2026-12-27 | 4.1 | `setTaskDone` in the task store, working checkboxes, "Mark complete" / "Reopen" in the details, and announcements through `announce()` and `LiveRegion` | `check` and `build` pass. Ticking, reopening, focus, announcements, an emptied folder and ticking after midnight checked at 375, 768, 1280 and 1440 px, by mouse, touch and keyboard, in both themes. The 3.12 checks were run again. Not tried with a real screen reader. |
| 2026-12-27 | 4.2 | Completed tasks stay in place, darkened and struck through, until the page is hidden. `keptIds` and `releaseKeptTasks` in the store, `surface-done` token, `just-done` animations and `strike-line` in `globals.css`. Folder counts show open tasks only. | `check` and `build` pass. Animation frames, reduced motion, counts, unticking in both places, and leaving and coming back checked at 375, 768, 1280 and 1440 px, in both themes. Contrast on `surface-done` calculated. The 3.12 and 4.1 checks were run again. |
| 2026-12-27 | 4.3 | "Add task" form in a native `<dialog>`: `AddTaskDialog`, `TaskForm` (reusable for editing in 4.4), `src/lib/task-form.ts` and `addTask` in the store. The form's open state joins the selection in `use-task-details.tsx`. | `check` and `build` pass. Every error message, the length limits, focus, closing without saving, and adding tasks to each folder checked at 320, 375, 768, 1280 and 1440 px, by mouse, touch and keyboard, in both themes. The 3.12 and 4.1 checks were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-27 | 4.6 | Tasks saved in `localStorage`: `src/lib/task-storage.ts` reads, validates and writes, `changeTasks` in the store saves every change, and `StorageNotice` in the app shell says when something is wrong. | `check` and `build` pass. Reloading after adding, ticking and reopening, the first visit, 15 kinds of damaged data, blocked and full storage, and dismissing the notice checked at 320, 375, 768, 1024 and 1440 px, in both themes. The 3.12 and 4.1–4.3 checks were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-27 | 4.4 | Edit and Delete in the task details. `TaskFormDialog` (was `AddTaskDialog`) adds and edits, `DeleteTaskDialog` asks first, `TaskDialogs` shows whichever is open. `updateTask` and `deleteTask` in the store, one `dialog` state in `use-task-details.tsx`. | `check` and `build` pass. Prefilled fields, errors, saving, moving between folders, cancelling, deleting open and finished tasks down to an empty page, focus, Escape, announcements and resizing checked at 320, 375, 768, 1024 and 1440 px, in both themes. The 3.12, 4.1–4.3 and 4.6 checks were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-27 | 4.7 | Tasks page: `TasksView`, `TaskFilterBar` and `src/lib/task-filters.ts`. A shared `Select` in `src/components/ui/select.tsx`, also used by the form, a shared `TaskListSkeleton`, and `startsOpen` on `TaskGroup`. | `check` and `build` pass. All 252 combinations of filters and sorting compared with a separate calculation on 70 varied tasks. Ticking, editing and deleting while filtered, clearing, both empty messages, and leaving and coming back checked at 320, 375, 768, 1024, 1280 and 1440 px, by mouse and keyboard, in both themes. The 3.12, 4.1–4.4 and 4.6 checks were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-27 | 4.5 | `SubtaskList` in the task details: add, tick and delete, with `addSubtask`, `setSubtaskDone` and `deleteSubtask` in the store. `Checkbox` and `Field` moved to `src/components/ui/` and shared with the task row and the form. | `check` and `build` pass. Adding several in a row, both error messages, ticking, deleting the first, middle and last, progress on Today and Tasks, reloading, focus, announcements and very long names checked at 320, 375, 768, 1024 and 1440 px, by mouse, touch and keyboard, in both themes. The 3.12, 4.1–4.4, 4.6 and 4.7 checks were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-27 | 4.8a | `ScheduleView`, `WeekGrid` and `ClassBlock` in `src/components/schedule/`: week grid from 768 px with previous, this and next week, and a weekend option. `getWeekDays` and `getSessionsOn` in `src/lib/schedule.ts`, `formatDateRange` in `src/lib/dates.ts`. Phones show a short message until 4.8c. | `check` and `build` pass. Week dates confirmed for four years in five time zones. Block positions, cut-off text, week buttons, weekend, sideways scrolling, keyboard and a Sunday checked at 768, 1024, 1280 and 1440 px, the message at 375 px, in a mix of themes. Earlier checks from 3.12 on were run again. Not tried on a real tablet or with a real screen reader. |
| 2026-12-27 | 4.8b | `DeadlineButton`, a list for deadlines outside 08:00–18:00 and a line for the current time in the week grid. `planDay` in `src/lib/schedule.ts` places everything without overlaps. `useClock` updates every minute. The weekend option says how many deadlines it hides. When the control that opened the details is gone, focus now goes to the page title on every page. | `check` and `build` pass. Deadlines at 07:59, 08:00, 18:00 and 18:01, during classes, several and 17 at the same time, the line, midnight, and opening, completing, editing and deleting with focus checked at 768, 1024, 1280 and 1440 px, in a mix of themes. Earlier checks from 3.12 on were run again. Not tried on a real tablet or with a real screen reader. |
| 2026-12-28 | 4.8c | `DayPicker` and `DayAgenda` for phones, with `getAgenda` in `src/lib/schedule.ts`. The message about a wider screen is gone. | `check` and `build` pass. Order, equal times, an empty day, long titles, day buttons, week arrows, midnight, weeks across a year end, switching to the grid, and opening, completing, editing and deleting with focus checked at 320, 360, 375 and 767 px by touch and keyboard, in a mix of themes. Earlier checks from 3.12 on were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-28 | 4.9 | `CoursesView` and `CourseSection` in `src/components/courses/`. The add form can open with a course already chosen. `getOpenTasks` in `src/lib/tasks.ts`, `getCourseSessions` in `src/lib/schedule.ts`. | `check` and `build` pass. Every open task under the right course, the next class at several times, adding from each course, ticking, editing, moving to another course and deleting with focus checked at 320, 360, 375, 768, 1024 and 1440 px by mouse, touch and keyboard, in a mix of themes. Earlier checks from 3.12 on were run again. Not tried on a real phone or with a real screen reader. |
| 2026-12-28 | 4.10 | The sidebar collapses to the icon rail from 1024 px. `useRailTooltip` in `src/hooks/` shows the names of its controls on hover and keyboard focus, also on tablets. | `check` and `build` pass. Both layouts, resizing, every tooltip by mouse and keyboard, Escape with the details open, a very short window and touch checked at 768, 1023, 1024 and 1440 px, in a mix of themes. Earlier checks from 3.12 on were run again. Not tried on a real tablet or with a real screen reader. |
| 2026-12-28 | 5.1 | Review of everything since the starter commit: 3 Blocking, 5 Should fix and 6 Polish items. First Blocking fix: open tabs no longer overwrite each other. `changeTasks` in the store starts from the saved tasks, and `watchSavedTasks` in `src/lib/task-storage.ts` shows changes from other tabs. | `check` and `build` pass. Adding, ticking, editing and deleting in two tabs, also when a tab misses the browser's message, full storage, and damaged and cleared data checked at 375 and 1280 px. Earlier checks from 3.12 on were run again. Not tried on a real phone. |
| 2026-12-28 | 5.1 | Second Blocking fix: the date, greeting, folders and "Overdue" stay right in a tab that stays open. `TimeKeeper` in the app shell calls `updateNow` in the store every minute and when the tab becomes visible again. It replaces `useClock`, so every page shares one time. On a new day, tasks ticked the day before leave their old folder. | `check` and `build` pass. A task becoming overdue, midnight, waking after 14 hours, the next class, and keeping focus and typed text checked with a simulated clock on Today, Tasks, Schedule and Courses, Today also at 375 px. Earlier checks from 3.12 on were run again. Not tried on a real phone. |
| 2026-12-28 | 5.1 | Last Blocking fix: high-contrast mode shows ticks, the line through completed titles, the selected day and today's dot on phones, the current-time line, the bar on the open task and an outline on main buttons. | `check` and `build` pass. Checked with forced colours on, light and dark, at 375 and 1280 px in Chromium, and with them off. Earlier checks from 3.12 on were run again. Not tried with real Windows contrast themes. |
| 2026-12-28 | 5.3 | Verification. No code changes. | `check` and `build` pass. Every feature walked through at 375 and 1280 px, in light by touch or mouse and in dark by keyboard, with reloads. 58 axe scans, all earlier checks and development mode run again. Not tried on a real phone, with a real screen reader, or in Safari or Firefox. |

## Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-27 | 90s desktop design | Student's choice. Replaced by the colourful campus. |
| 2026-12-27 | Pale grey-teal desktop instead of strong 90s teal | Page titles and text sit directly on it and must stay readable. Replaced by section colours. |
| 2026-12-27 | Jersey 15 for page titles | In Pixelify Sans, the first try, a capital "C" looked like a "D" |
| 2026-12-27 | Arimo for all other text | Close to the period's system fonts and readable at small sizes. Replaced by Rubik. |
| 2026-12-27 | Due labels use weekday names only for two to six days ahead | Seven days ahead has the same name as today, and a past weekday looks like an upcoming one |
| 2026-12-27 | Uiverse allowed as a component source, next to Aceternity | Student's choice. MIT licensed. |
| 2026-12-27 | "Colourful campus" design: folders, section colours, pixel campus, Rubik | The student wanted something unique, modern, calm and colourful, and not all 90s |
| 2026-12-27 | Completing or reopening a task also updates the store's `now` | Otherwise a task ticked after midnight would not show under "Completed today" |
| 2026-12-27 | The due date starts empty, and past dates are allowed | A default is easily saved by mistake, and students add work they are already late with |

## Open questions

- Which stage 4 features to build? At least one is needed.
- What goes on the Settings page? The build prompts only create a placeholder.

## Known issues

- Should fix, 5.1 review: at 200% text on a phone, the logo name runs into the Settings button, the bottom bar labels collide and Courses scrolls sideways by 12 px.
- Should fix, 5.1 review: Escape discards a half-filled task form without asking.
- Should fix, 5.1 review: Settings is only a placeholder.
- Should fix, 5.1 review: every task folder on Courses is called "Open tasks" for screen readers.
- If another tab deletes a task while its edit form is open, the form closes and the typed text is lost.
- The sample tasks keep the dates of the first visit, so they become overdue.
- `ModalTitle` in `src/components/ui/animated-modal.tsx` still uses `font-display font-semibold text-xl`, which would give small, faked-bold pixel text. Nothing uses it yet. Change it to semibold Rubik before using the modal.
