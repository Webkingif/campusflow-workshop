import { useId } from "react";
import { formatShortDate, isSameDay } from "@/lib/dates";
import { classSessions } from "@/lib/sample-data";
import {
  getMinutesOfDay,
  gridEndHour,
  gridStartHour,
  planDay,
  type DayPlan,
} from "@/lib/schedule";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";
import { ClassBlock } from "./class-block";
import { DeadlineButton } from "./deadline-button";
import { toGridPercent } from "./grid-position";

const hours = Array.from({ length: gridEndHour - gridStartHour }, (_, i) => gridStartHour + i);

/** 5 rem for each hour: a one-hour class needs four lines of text in the narrowest column. */
const bodyHeight = "h-200";

type WeekGridProps = {
  days: Date[];
  tasks: Task[];
  now: Date;
};

/** Days as columns and hours as rows. Each day is a section, so it also reads well as a list. */
export function WeekGrid({ days, tasks, now }: WeekGridProps) {
  const plans = days.map((day) => ({ day, plan: planDay(classSessions, tasks, day) }));

  return (
    // Focusable, so the keyboard can scroll it when the columns don't fit.
    <div
      role="region"
      aria-label="Timetable"
      tabIndex={0}
      // The scroll padding keeps focused deadlines out from under the hours.
      className="scroll-pl-16 overflow-x-auto rounded-xl bg-surface p-3 pb-5"
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `3.25rem ${plans
            .map(({ plan }) => `minmax(${getMinWidth(plan)}, 1fr)`)
            .join(" ")}`,
        }}
      >
        <HourLabels />
        {plans.map(({ day, plan }) => (
          <DayColumn key={day.toISOString()} day={day} plan={plan} now={now} />
        ))}
      </div>
    </div>
  );
}

/** The narrowest column that shows its text in full: two blocks side by side, a deadline, a class. */
function getMinWidth({ deadlines, outside }: DayPlan): string {
  if (deadlines.some(({ isHalf }) => isHalf)) return "15.25rem";
  return deadlines.length + outside.length > 0 ? "7.75rem" : "7rem";
}

/** Hidden from screen readers, because every class says its own times. */
function HourLabels() {
  return (
    // Stays in view when the grid scrolls sideways. The offset covers the padding of the region.
    <div aria-hidden="true" className="sticky -left-3 z-10 -ml-3 bg-surface pt-14 pl-3">
      <div className={cn("relative", bodyHeight)}>
        {[...hours, gridEndHour].map((hour, index) => (
          <span
            key={hour}
            className="absolute right-2 -translate-y-1/2 text-xs text-muted-foreground tabular-nums"
            style={{ top: `${(index / hours.length) * 100}%` }}
          >
            {String(hour).padStart(2, "0")}:00
          </span>
        ))}
      </div>
    </div>
  );
}

type DayColumnProps = {
  day: Date;
  plan: DayPlan;
  now: Date;
};

function DayColumn({ day, plan, now }: DayColumnProps) {
  const id = useId();
  const isToday = isSameDay(day, now);

  return (
    <section aria-labelledby={id} className="min-w-0">
      <div className="h-14 px-1 pb-2">
        <h3
          id={id}
          className={cn(
            "flex h-full flex-col items-center justify-center rounded-md text-sm leading-5 font-semibold",
            isToday && "bg-mint",
          )}
        >
          {formatShortDate(day)}
          {isToday ? <span className="font-normal">Today</span> : null}
        </h3>
      </div>

      <div
        className={cn(
          "relative border-l border-border",
          bodyHeight,
          isToday && "bg-surface-muted",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 flex flex-col border-b border-border">
          {hours.map((hour) => (
            <div key={hour} className="flex-1 border-t border-border" />
          ))}
        </div>
        {plan.sessions.length === 0 ? (
          <p className="sr-only">No classes</p>
        ) : (
          <ul aria-label="Classes">
            {plan.sessions.map(({ session, isHalf }) => (
              <ClassBlock key={session.id} session={session} isHalf={isHalf} />
            ))}
          </ul>
        )}
        {plan.deadlines.length > 0 ? (
          <ul aria-label="Deadlines">
            {plan.deadlines.map(({ task, top, isHalf }) => (
              <li
                key={task.id}
                className={cn(
                  "absolute right-1",
                  isHalf ? "left-[calc(50%+0.125rem)]" : "left-1",
                )}
                style={{ top: `${toGridPercent(top)}%` }}
              >
                <DeadlineButton task={task} now={now} />
              </li>
            ))}
          </ul>
        ) : null}
        {isToday ? <NowLine now={now} /> : null}
      </div>

      {plan.outside.length > 0 ? (
        <div className="px-1 pt-3">
          <h4 id={`${id}-outside`} className="text-xs text-balance text-muted-foreground">
            Due outside class hours
          </h4>
          <ul aria-labelledby={`${id}-outside`} className="mt-1.5 flex flex-col gap-1">
            {plan.outside.map((task) => (
              <li key={task.id}>
                <DeadlineButton task={task} now={now} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

/** Marks the current time. Decorative, and never in the way of a click. Keeps a colour in high-contrast mode. */
function NowLine({ now }: { now: Date }) {
  const position = toGridPercent(getMinutesOfDay(now));
  if (position < 0 || position > 100) return null;

  return (
    <div
      aria-hidden="true"
      data-now-line
      className="pointer-events-none absolute inset-x-0 h-0.5 -translate-y-1/2 bg-primary forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
      style={{ top: `${position}%` }}
    >
      <span className="absolute top-1/2 -left-1 size-2.5 -translate-y-1/2 rounded-full bg-primary forced-colors:bg-[Highlight]" />
    </div>
  );
}
