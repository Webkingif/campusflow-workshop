"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useClock } from "@/hooks/use-clock";
import { useTasks } from "@/hooks/use-tasks";
import { announce } from "@/lib/announcer";
import { addDays, formatDateRange } from "@/lib/dates";
import { getOpenTasksDueOn, getWeekDays } from "@/lib/schedule";
import { WeekGrid } from "./week-grid";

const buttonStyles =
  "flex min-h-11 cursor-pointer items-center gap-1 rounded-md bg-surface px-3 font-medium hover:bg-surface-muted";

/** The weekly timetable. The page around it supplies the title. */
export function ScheduleView() {
  const state = useTasks();
  const now = useClock();
  /** Weeks from the current one, so "This week" is still right after midnight on Sunday. */
  const [weekOffset, setWeekOffset] = useState(0);
  const [showsWeekend, setShowsWeekend] = useState(false);

  if (state.status === "loading" || !now) {
    return (
      <>
        <p className="sr-only">Loading your schedule</p>
        <div className="h-21 w-72 rounded-xl bg-surface" />
        <div className="h-220 rounded-xl bg-surface" />
      </>
    );
  }

  const { tasks } = state;
  const getWeek = (offset: number) => getWeekDays(addDays(now, offset * 7));
  const getDays = (offset: number) => getWeek(offset).slice(0, showsWeekend ? 7 : 5);
  const days = getDays(weekOffset);
  const hiddenDeadlines = getWeek(weekOffset)
    .slice(days.length)
    .flatMap((day) => getOpenTasksDueOn(tasks, day)).length;

  function showWeek(offset: number) {
    setWeekOffset(offset);
    announce(formatDateRange(getDays(offset)));
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">{formatDateRange(days)}</h2>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => showWeek(weekOffset - 1)}
              className={`${buttonStyles} pl-2`}
            >
              <ChevronLeftIcon className="size-5" aria-hidden="true" />
              Previous week
            </button>
            <button type="button" onClick={() => showWeek(0)} className={buttonStyles}>
              This week
            </button>
            <button
              type="button"
              onClick={() => showWeek(weekOffset + 1)}
              className={`${buttonStyles} pr-2`}
            >
              Next week
              <ChevronRightIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
            <Checkbox
              checked={showsWeekend}
              onChange={(event) => setShowsWeekend(event.currentTarget.checked)}
            />
            <span>
              Show weekend
              {hiddenDeadlines > 0 ? (
                <span className="font-normal">
                  {" "}
                  ({hiddenDeadlines} {hiddenDeadlines === 1 ? "deadline" : "deadlines"})
                </span>
              ) : null}
            </span>
          </label>
        </div>
      </div>
      <WeekGrid days={days} tasks={tasks} now={now} />
    </>
  );
}
