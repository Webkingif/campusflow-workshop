import type { ClassSession } from "@/types";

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
  // Sunday is 0 in getDay() and 7 in the timetable.
  const today = now.getDay() || 7;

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
