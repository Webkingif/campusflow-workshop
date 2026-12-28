/**
 * Date helpers. All of them are pure and use local time. Pass `now` in: never read the clock here.
 */

const LOCALE = "en-GB";

const time = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const longWeekday = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
const shortWeekday = new Intl.DateTimeFormat(LOCALE, { weekday: "short" });
const dayLongMonth = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long" });
const dayShortMonth = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" });

export type DayPeriod = "morning" | "afternoon" | "evening";

/** Morning before 12:00, afternoon before 18:00, then evening. */
export function getDayPeriod(date: Date): DayPeriod {
  const hour = date.getHours();
  if (hour < 12) return "morning";
  return hour < 18 ? "afternoon" : "evening";
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Moves by calendar days and keeps the local time, including across clock changes. */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** "14:00" */
export function formatTime(date: Date): string {
  return time.format(date);
}

/** "Wednesday" */
export function formatWeekday(date: Date): string {
  return longWeekday.format(date);
}

/** "Wednesday 18 December". Built from two parts because some browsers add a comma. */
export function formatLongDate(date: Date): string {
  return `${formatWeekday(date)} ${dayLongMonth.format(date)}`;
}

/** "Thu 19 Dec". Built from two parts because some browsers add a comma. */
export function formatShortDate(date: Date): string {
  return `${shortWeekday.format(date)} ${dayShortMonth.format(date)}`;
}

/**
 * "Today", "Tomorrow", "Yesterday", "Thu" or "18 Dec".
 *
 * Weekday names cover two to six days ahead only. Seven days ahead has the same name as today,
 * and a past weekday would read as an upcoming one, so both show the date instead.
 */
export function formatDay(date: Date, now: Date): string {
  const today = startOfDay(now);

  if (isSameDay(date, today)) return "Today";
  if (isSameDay(date, addDays(today, 1))) return "Tomorrow";
  if (isSameDay(date, addDays(today, -1))) return "Yesterday";
  if (date > today && date < addDays(today, 7)) return shortWeekday.format(date);
  return dayShortMonth.format(date);
}

/** "Today · 23:59" or "Thu · 14:00". Dates further away leave out the time: "18 Dec". */
export function formatDue(due: string, now: Date): string {
  const date = new Date(due);
  const today = startOfDay(now);
  const isNear = date >= addDays(today, -1) && date < addDays(today, 7);
  return isNear ? `${formatDay(date, now)} · ${formatTime(date)}` : formatDay(date, now);
}

/** Local time as `YYYY-MM-DDTHH:MM`, the format of a datetime-local input. */
export function toLocalInputValue(date: Date): string {
  const pad = (value: number, length = 2) => String(value).padStart(length, "0");
  const day = `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `${day}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** "16–20 December 2024", with the month or year repeated only when it changes. */
export function formatDateRange(days: Date[]): string {
  const first = days[0];
  const last = days[days.length - 1];
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", options).format(date);

  const end = format(last, { day: "numeric", month: "long", year: "numeric" });
  if (first.getFullYear() !== last.getFullYear()) {
    return `${format(first, { day: "numeric", month: "long", year: "numeric" })} – ${end}`;
  }
  if (first.getMonth() !== last.getMonth()) {
    return `${format(first, { day: "numeric", month: "long" })} – ${end}`;
  }
  return `${first.getDate()}–${end}`;
}
