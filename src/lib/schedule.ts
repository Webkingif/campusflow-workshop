import { addDays, isSameDay, startOfDay } from "@/lib/dates";
import type { ClassSession, SessionKind, Task } from "@/types";

/** The hours that the week grid shows. */
export const gridStartHour = 8;
export const gridEndHour = 18;

/** How much of the grid a deadline button covers: 44 px, where an hour is 80 px. */
export const deadlineMinutes = 33;
/** From the top of one button to the next, with a small gap. */
const deadlineStep = 35;

export const sessionKindLabels: Record<SessionKind, string> = {
  lecture: "Lecture",
  lab: "Lab",
  tutorial: "Tutorial",
};

export type UpcomingSession = {
  session: ClassSession;
  start: Date;
  end: Date;
};

/** Moves a "HH:MM" time to the day that is `days` from `now`, in local time. */
function atTime(now: Date, days: number, time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, hours, minutes);
}

/** The next `count` classes that start after `now`, soonest first. The timetable repeats weekly. */
export function getNextSessions(
  sessions: ClassSession[],
  now: Date,
  count: number,
): UpcomingSession[] {
  const today = getWeekday(now);

  return (
    sessions
      // Each class can fill every place, so look at as many of its repeats as could be needed.
      .flatMap((session) =>
        Array.from({ length: count + 1 }, (_, week) => {
          const days = session.weekday - today + week * 7;
          return {
            session,
            start: atTime(now, days, session.start),
            end: atTime(now, days, session.end),
          };
        }),
      )
      .filter(({ start }) => start > now)
      .sort((a, b) => a.start.getTime() - b.start.getTime())
      .slice(0, count)
  );
}

/** Midnight on the seven days, Monday to Sunday, of the week that contains `date`. */
export function getWeekDays(date: Date): Date[] {
  const monday = addDays(startOfDay(date), 1 - getWeekday(date));
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/** The classes on a day, in time order. */
export function getSessionsOn(sessions: ClassSession[], day: Date): ClassSession[] {
  return sessions
    .filter(({ weekday }) => weekday === getWeekday(day))
    .sort((a, b) => getMinutes(a.start) - getMinutes(b.start));
}

export type DayPlan = {
  /** `isHalf` is true when a deadline needs the other half of the column. */
  sessions: { session: ClassSession; isHalf: boolean }[];
  /** Deadlines on the grid. `top` is in minutes from midnight. */
  deadlines: { task: Task; top: number; isHalf: boolean }[];
  /** Open tasks due before or after the hours of the grid. */
  outside: Task[];
};

/** Places the classes and open deadlines of a day, so that nothing overlaps. */
export function planDay(allSessions: ClassSession[], tasks: Task[], day: Date): DayPlan {
  const sessions = getSessionsOn(allSessions, day);
  const due = getOpenTasksDueOn(tasks, day);
  const inside = due.filter(isOnGrid);
  const tops = stackDeadlines(inside.map(getDueMinutes));

  const isClash = (session: ClassSession, top: number) =>
    top < getMinutes(session.end) && top + deadlineMinutes > getMinutes(session.start);

  return {
    sessions: sessions.map((session) => ({
      session,
      isHalf: tops.some((top) => isClash(session, top)),
    })),
    deadlines: inside.map((task, index) => ({
      task,
      top: tops[index],
      isHalf: sessions.some((session) => isClash(session, tops[index])),
    })),
    outside: due.filter((task) => !isOnGrid(task)),
  };
}

export type AgendaItem = { type: "class"; session: ClassSession } | { type: "deadline"; task: Task };

/** The classes and open deadlines of a day in time order. A class goes before a deadline. */
export function getAgenda(allSessions: ClassSession[], tasks: Task[], day: Date): AgendaItem[] {
  const classes = getSessionsOn(allSessions, day).map((session) => ({
    minutes: getMinutes(session.start),
    item: { type: "class" as const, session },
  }));
  const deadlines = getOpenTasksDueOn(tasks, day).map((task) => ({
    minutes: getDueMinutes(task),
    item: { type: "deadline" as const, task },
  }));
  // The sort keeps the order of items at the same time.
  return [...classes, ...deadlines]
    .sort((a, b) => a.minutes - b.minutes)
    .map(({ item }) => item);
}

/** Open tasks due on a day, in time order. */
export function getOpenTasksDueOn(tasks: Task[], day: Date): Task[] {
  return tasks
    .filter(({ completedAt, due }) => completedAt === null && isSameDay(new Date(due), day))
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
}

/** Moves deadlines down until none overlap, then up again if the last ones pass the end. */
function stackDeadlines(times: number[]): number[] {
  const start = gridStartHour * 60;
  const end = gridEndHour * 60;
  // With too many for one day, they overlap a little instead of leaving the grid.
  const step = Math.min(deadlineStep, (end - start - deadlineMinutes) / (times.length - 1 || 1));

  const tops = [...times];
  for (let i = 1; i < tops.length; i++) tops[i] = Math.max(tops[i], tops[i - 1] + step);

  let lowest = end - deadlineMinutes;
  for (let i = tops.length - 1; i >= 0; i--) {
    tops[i] = Math.min(tops[i], lowest);
    lowest = tops[i] - step;
  }
  return tops;
}

function isOnGrid(task: Task): boolean {
  const minutes = getDueMinutes(task);
  return minutes >= gridStartHour * 60 && minutes <= gridEndHour * 60;
}

function getDueMinutes(task: Task): number {
  return getMinutesOfDay(new Date(task.due));
}

/** The classes of a course, from Monday to Sunday. */
export function getCourseSessions(sessions: ClassSession[], courseId: string): ClassSession[] {
  return sessions
    .filter((session) => session.courseId === courseId)
    .sort((a, b) => a.weekday - b.weekday || getMinutes(a.start) - getMinutes(b.start));
}

/** Minutes from midnight, by the clock on the wall. */
export function getMinutesOfDay(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

/** Minutes from midnight to a "HH:MM" time. */
export function getMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** Sunday is 0 in getDay() and 7 in the timetable. */
function getWeekday(date: Date): number {
  return date.getDay() || 7;
}
