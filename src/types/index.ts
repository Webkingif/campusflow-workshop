/** Matches the data-course values and --cf-course-N tokens in globals.css. */
export type CourseColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** 1 = Monday … 7 = Sunday. Note that Date.getDay() uses 0 for Sunday. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Priority = "low" | "medium" | "high";

export type SessionKind = "lecture" | "lab" | "tutorial";

export type Course = {
  id: string;
  /** Short code shown in lists, e.g. "CHM 201". */
  code: string;
  title: string;
  color: CourseColor;
};

export type Subtask = {
  id: string;
  title: string;
  done: boolean;
};

export type Task = {
  id: string;
  title: string;
  /** null when the task doesn't belong to a course. */
  courseId: string | null;
  /** ISO date string. */
  due: string;
  priority: Priority;
  /** Empty string when there are no notes. */
  notes: string;
  subtasks: Subtask[];
  /** ISO date string, or null while the task is open. */
  completedAt: string | null;
};

/** The parts of a task that the student fills in. */
export type NewTask = Pick<Task, "title" | "courseId" | "due" | "priority" | "notes">;

/** A class that repeats every week. */
export type ClassSession = {
  id: string;
  courseId: string;
  weekday: Weekday;
  /** Local time, "HH:MM" in 24-hour format. */
  start: string;
  end: string;
  location: string;
  kind: SessionKind;
};
