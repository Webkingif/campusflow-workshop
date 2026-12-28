"use client";

import { PlusIcon } from "@heroicons/react/20/solid";
import { useId } from "react";
import { TaskGroup } from "@/components/tasks/task-group";
import { useTaskDetails } from "@/hooks/use-task-details";
import { formatDay, formatTime, formatWeekday } from "@/lib/dates";
import { getNextSessions, getWeekDays, sessionKindLabels } from "@/lib/schedule";
import type { ClassSession, Course, Task } from "@/types";

type CourseSectionProps = {
  course: Course;
  /** The classes of this course, in the order of the week. */
  sessions: ClassSession[];
  /** The open tasks of this course, soonest first. */
  tasks: Task[];
  /** The same time as on the other pages with task lists. */
  now: Date;
  /** The current time, for the next class. */
  clock: Date;
};

/** One course: its classes, its next class and its open tasks. */
export function CourseSection({ course, sessions, tasks, now, clock }: CourseSectionProps) {
  const { openDialog } = useTaskDetails();
  const titleId = useId();
  const weekDays = getWeekDays(clock);
  const [next] = getNextSessions(sessions, clock, 1);

  return (
    <section
      aria-labelledby={titleId}
      data-course={course.color}
      className="course-border @container rounded-xl border-l-3 bg-surface p-4 md:p-5"
    >
      {/* On the smallest phones a long word in the title doesn't fit beside the button. */}
      <div className="flex flex-col items-start justify-between gap-x-4 gap-y-3 @min-[19rem]:flex-row">
        <div className="min-w-0">
          <h2 id={titleId} className="text-xl font-semibold">
            {course.title}
          </h2>
          <p className="course-tint mt-1 w-fit rounded-full px-2 text-sm">{course.code}</p>
        </div>
        <button
          type="button"
          aria-label={`Add task to ${course.title}`}
          onClick={(event) =>
            openDialog({ type: "add", courseId: course.id }, event.currentTarget)
          }
          className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-surface-muted pr-4 pl-3 font-medium hover:bg-border"
        >
          <PlusIcon className="size-5" aria-hidden="true" />
          Add task
        </button>
      </div>

      {/* Follows the card's own width, so it also stacks beside the details panel. */}
      <div className="mt-4 grid gap-4 @min-[34rem]:grid-cols-2">
        <div>
          <h3 className="font-semibold">Weekly classes</h3>
          {sessions.length === 0 ? (
            <p className="mt-1 text-muted-foreground">No classes for this course.</p>
          ) : (
            <ul className="mt-1 flex flex-col gap-2">
              {sessions.map((session) => (
                <li key={session.id}>
                  <p className="tabular-nums">
                    {formatWeekday(weekDays[session.weekday - 1])} · {session.start}–{session.end}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {sessionKindLabels[session.kind]} · {session.location}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
        {next ? (
          <div>
            <h3 className="font-semibold">Next class</h3>
            <div className="course-tint course-border mt-2 rounded-md border-l-3 px-3 py-2.5">
              <p className="tabular-nums">
                {formatDay(next.start, clock)} · {formatTime(next.start)}–{formatTime(next.end)}
              </p>
              <p className="text-sm">
                {sessionKindLabels[next.session.kind]} · {next.session.location}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-5">
        <TaskGroup
          title="Open tasks"
          headingLevel={3}
          tone="lilac"
          tasks={tasks}
          now={now}
          emptyText="No open tasks for this course."
        />
      </div>
    </section>
  );
}
