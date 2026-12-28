"use client";

import { useLayoutEffect } from "react";
import { TaskGroup } from "@/components/tasks/task-group";
import { useClock } from "@/hooks/use-clock";
import { useTasks } from "@/hooks/use-tasks";
import { classSessions, courses } from "@/lib/sample-data";
import { getCourseSessions } from "@/lib/schedule";
import { releaseKeptTasks } from "@/lib/task-store";
import { getOpenTasks } from "@/lib/tasks";
import { CourseSection } from "./course-section";

/** Every course with its open tasks. The page around it supplies the title. */
export function CoursesView() {
  const state = useTasks();
  const clock = useClock();

  // Visited pages stay mounted but hidden. The cleanup runs when this one is hidden.
  useLayoutEffect(() => releaseKeptTasks, []);

  if (state.status === "loading" || !clock) {
    return (
      <>
        <p className="sr-only">Loading your courses</p>
        {courses.map(({ id }) => (
          <div key={id} className="h-88 rounded-xl bg-surface" />
        ))}
      </>
    );
  }

  const { now } = state;
  const openTasks = getOpenTasks(state.tasks, state.keptIds);

  return (
    <>
      {courses.map((course) => (
        <CourseSection
          key={course.id}
          course={course}
          sessions={getCourseSessions(classSessions, course.id)}
          tasks={openTasks.filter(({ courseId }) => courseId === course.id)}
          now={now}
          clock={clock}
        />
      ))}
      <TaskGroup
        title="No course"
        tone="lilac"
        // Also tasks of a course that is no longer in the list, which show "No course" everywhere.
        tasks={openTasks.filter(({ courseId }) => !courses.some(({ id }) => id === courseId))}
        now={now}
      />
    </>
  );
}
