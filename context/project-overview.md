# Project overview

What we are building, for whom, and where it stops. Full brief: `docs/PROJECT_BRIEF.md`.

## Product

CampusFlow is a responsive web app that helps university students plan and finish coursework. It shows tasks, deadlines and the weekly class schedule in one place, so a student always knows what to do next.

This copy has its own look, a **90s desktop** design (see `ui-context.md`). It follows the steps in `prompts/BUILD_PROMPTS.md` but is not meant to match the instructor's reference app.

## Users

| User | Need |
| --- | --- |
| Undergraduate with a full course load | See everything due this week across courses |
| Student who works part-time | Fit study into limited time and spot clashes early |
| Student who tends to fall behind | See overdue work without judgement, and a clear next step |

They plan on laptops and check phones between classes.

## Goals

1. Within seconds of opening the app, a student can name the next thing they need to do.
2. Adding or completing a task takes a few seconds, on a phone or a laptop.
3. Work survives a page reload without an account.
4. Everyone can use it: keyboard only, screen reader, light or dark theme, reduced motion.

## Features

**Core: the Today screen (build stage 3)**

- App frame: sidebar on desktop, icon rail on tablet, top and bottom bars on mobile
- Today page: overdue, due today, this week by day, completed today
- Next class card
- Task details: side panel from 1024 px, full-screen sheet below

**Chosen features (build stage 4)**

Pick at least one. The choice is recorded in `progress-tracker.md`.

| Step | Feature | Depends on |
| --- | --- | --- |
| 4.1 | Mark tasks complete | |
| 4.2 | Smooth completion animation | 4.1 |
| 4.3 | Add a task with validation | |
| 4.4 | Edit and delete | 4.3 (reuses its form) |
| 4.5 | Subtasks | |
| 4.6 | Save tasks in the browser | |
| 4.7 | Tasks page with filters and sort | |
| 4.8a–c | Weekly schedule: grid, deadlines, mobile agenda | |
| 4.9 | Courses page | 4.3 for its "Add task" button |
| 4.10 | Collapsible sidebar | |

## Out of scope

Accounts and login, a backend or database, API routes, multi-user features, notifications or email, integrations with university systems, and AI features inside the app.

The 90s theme is a visual style only. Draggable or resizable windows, a working taskbar or start menu, a boot screen and sound effects are out of scope.

## Done means

- The Today screen and at least one stage 4 feature work on phone and desktop.
- `npm run check` and `npm run build` pass, with no console errors.
- The app is deployed and the live link is submitted (stage 6).
