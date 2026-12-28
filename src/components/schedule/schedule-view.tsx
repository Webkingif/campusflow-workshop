"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useClock } from "@/hooks/use-clock";
import { useTasks } from "@/hooks/use-tasks";
import { announce } from "@/lib/announcer";
import { addDays, formatDateRange, formatLongDate } from "@/lib/dates";
import { classSessions } from "@/lib/sample-data";
import { getOpenTasksDueOn, getWeekDays } from "@/lib/schedule";
import { DayAgenda } from "./day-agenda";
import { DayPicker } from "./day-picker";
import { WeekGrid } from "./week-grid";

const buttonStyles =
  "flex min-h-11 cursor-pointer items-center gap-1 rounded-md bg-surface px-3 font-medium hover:bg-surface-muted";

/** The week as a grid, or one day at a time below 768 px. The page around it supplies the title. */
export function ScheduleView() {
  const state = useTasks();
  const now = useClock();
  /** Weeks from the current one, so "This week" is still right after midnight on Sunday. */
  const [weekOffset, setWeekOffset] = useState(0);
  const [showsWeekend, setShowsWeekend] = useState(false);
  /** From 0 for Monday, for the phone view. Null follows today, also past midnight. */
  const [chosenDay, setChosenDay] = useState<number | null>(null);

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
  const week = getWeek(weekOffset);
  const days = getDays(weekOffset);
  const todayIndex = (now.getDay() + 6) % 7;
  const selectedDay = chosenDay ?? todayIndex;
  const hiddenDeadlines = week
    .slice(days.length)
    .flatMap((day) => getOpenTasksDueOn(tasks, day)).length;

  function showWeek(offset: number) {
    setWeekOffset(offset);
    const isPhone = !window.matchMedia("(min-width: 48rem)").matches;
    announce(formatDateRange(isPhone ? getWeek(offset) : getDays(offset)));
  }

  function selectDay(index: number) {
    setChosenDay(weekOffset === 0 && index === todayIndex ? null : index);
    announce(formatLongDate(week[index]));
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">
          <span className="md:hidden">{formatDateRange(week)}</span>
          <span className="hidden md:inline">{formatDateRange(days)}</span>
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => showWeek(weekOffset - 1)}
              className={`${buttonStyles} md:pl-2`}
            >
              <ChevronLeftIcon className="size-5" aria-hidden="true" />
              <span className="max-md:sr-only">Previous week</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setChosenDay(null);
                showWeek(0);
              }}
              className={buttonStyles}
            >
              This week
            </button>
            <button
              type="button"
              onClick={() => showWeek(weekOffset + 1)}
              className={`${buttonStyles} md:pr-2`}
            >
              <span className="max-md:sr-only">Next week</span>
              <ChevronRightIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
          <label className="hidden min-h-11 cursor-pointer items-center gap-3 font-medium md:flex">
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

      <div className="flex flex-col gap-4 md:hidden">
        <DayPicker days={week} selectedIndex={selectedDay} now={now} onSelect={selectDay} />
        <DayAgenda day={week[selectedDay]} sessions={classSessions} tasks={tasks} now={now} />
      </div>
      <div className="hidden md:block">
        <WeekGrid days={days} tasks={tasks} now={now} />
      </div>
    </>
  );
}
