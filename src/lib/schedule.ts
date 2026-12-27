import { addDays, startOfDay } from "@/lib/dates";
import type { ClassSession, SessionKind } from "@/types";

/** The hours that the week grid shows. */
export const gridStartHour = 8;
export const gridEndHour = 18;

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

/** Minutes from midnight to a "HH:MM" time. */
export function getMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/** Sunday is 0 in getDay() and 7 in the timetable. */
function getWeekday(date: Date): number {
  return date.getDay() || 7;
}
