import type { ClassSession, Course, Task } from "@/types";

export const courses: Course[] = [
  { id: "chm-201", code: "CHM 201", title: "Organic Chemistry", color: 1 },
  { id: "mth-210", code: "MTH 210", title: "Linear Algebra", color: 2 },
  { id: "csc-205", code: "CSC 205", title: "Data Structures", color: 3 },
  { id: "his-104", code: "HIS 104", title: "Modern World History", color: 4 },
  { id: "eco-202", code: "ECO 202", title: "Microeconomics", color: 5 },
];

export const classSessions: ClassSession[] = [
  { id: "mon-mth", courseId: "mth-210", weekday: 1, start: "09:00", end: "10:00", location: "Maths Building 1.04", kind: "lecture" },
  { id: "mon-csc", courseId: "csc-205", weekday: 1, start: "13:00", end: "14:00", location: "Lecture Theatre B", kind: "lecture" },
  { id: "tue-chm", courseId: "chm-201", weekday: 2, start: "10:00", end: "11:00", location: "Science Hall 2", kind: "lecture" },
  { id: "tue-eco", courseId: "eco-202", weekday: 2, start: "14:00", end: "15:30", location: "Business School 3.12", kind: "lecture" },
  { id: "wed-his", courseId: "his-104", weekday: 3, start: "11:00", end: "12:00", location: "Arts Building 0.21", kind: "lecture" },
  { id: "wed-csc", courseId: "csc-205", weekday: 3, start: "15:00", end: "17:00", location: "Computer Lab 4", kind: "lab" },
  { id: "thu-chm", courseId: "chm-201", weekday: 4, start: "09:00", end: "12:00", location: "Chemistry Lab 1", kind: "lab" },
  { id: "thu-mth", courseId: "mth-210", weekday: 4, start: "14:00", end: "15:00", location: "Maths Building 2.10", kind: "tutorial" },
  { id: "fri-his", courseId: "his-104", weekday: 5, start: "10:00", end: "11:00", location: "Arts Building 1.08", kind: "tutorial" },
  { id: "fri-eco", courseId: "eco-202", weekday: 5, start: "13:00", end: "14:00", location: "Business School 2.05", kind: "tutorial" },
];

/**
 * Sample tasks with due dates relative to `now`: two overdue, two due later today, five in the
 * next seven days, two after that, and one completed today.
 *
 * Pure: the same `now` always gives the same tasks. The caller supplies the time, because this
 * project's cacheComponents setting rejects reading the clock while prerendering.
 */
export function createSampleTasks(now: Date): Task[] {
  /** Local time `days` from today. Date handles month ends and clock changes. */
  const at = (days: number, hours: number, minutes = 0, seconds = 0) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, hours, minutes, seconds);

  const endOfToday = at(0, 23, 59, 59);
  // Late in the evening 18:00 has already passed, so fall back to the end of the day.
  const thisEvening = at(0, 18) > now ? at(0, 18) : endOfToday;

  // An hour ago, but never before midnight, so it always counts as completed today.
  const completedAt = new Date(Math.max(now.getTime() - 60 * 60 * 1000, at(0, 0).getTime()));

  return [
    // Overdue
    {
      id: "task-problem-set",
      title: "Problem set 4: eigenvalues",
      courseId: "mth-210",
      due: at(-1, 17).toISOString(),
      priority: "high",
      notes: "Questions 1 to 5. Show the working for question 3.",
      subtasks: [
        { id: "ps-1", title: "Question 1", done: true },
        { id: "ps-2", title: "Question 2", done: true },
        { id: "ps-3", title: "Question 3", done: false },
        { id: "ps-4", title: "Question 4", done: false },
        { id: "ps-5", title: "Question 5", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-seminar-reading",
      title: "Read the seminar chapter on the Marshall Plan",
      courseId: "his-104",
      due: at(-3, 10).toISOString(),
      priority: "medium",
      notes: "",
      subtasks: [],
      completedAt: null,
    },

    // Due later today
    {
      id: "task-lab-report",
      title: "Titration lab report",
      courseId: "chm-201",
      due: thisEvening.toISOString(),
      priority: "high",
      notes: "Submit as a PDF. Include the raw results table as an appendix.",
      subtasks: [
        { id: "lab-1", title: "Plot the titration curve", done: true },
        { id: "lab-2", title: "Write the discussion", done: false },
        { id: "lab-3", title: "Check the references", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-quiz",
      title: "Online quiz: supply and demand",
      courseId: "eco-202",
      due: endOfToday.toISOString(),
      priority: "medium",
      notes: "Twenty minutes, one attempt.",
      subtasks: [],
      completedAt: null,
    },

    // Next seven days
    {
      id: "task-linked-list",
      title: "Linked list exercise",
      courseId: "csc-205",
      due: at(1, 10).toISOString(),
      priority: "medium",
      notes: "",
      subtasks: [],
      completedAt: null,
    },
    {
      id: "task-library-books",
      title: "Return library books",
      courseId: null,
      due: at(2, 16).toISOString(),
      priority: "low",
      notes: "",
      subtasks: [],
      completedAt: null,
    },
    {
      id: "task-essay-plan",
      title:
        "Essay plan: compare the economic and political causes of decolonisation in West Africa and South-East Asia after 1945, using at least four primary sources",
      courseId: "his-104",
      due: at(3, 12).toISOString(),
      priority: "medium",
      notes: "One page. Bring a printed copy to the tutorial.",
      subtasks: [
        { id: "essay-1", title: "Choose four sources", done: true },
        { id: "essay-2", title: "Draft the main argument", done: false },
        { id: "essay-3", title: "Outline each section", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-pre-lab",
      title: "Pre-lab questions: recrystallisation",
      courseId: "chm-201",
      due: at(5, 9).toISOString(),
      priority: "high",
      notes: "Needed before entering the lab.",
      subtasks: [],
      completedAt: null,
    },
    {
      id: "task-case-study",
      title: "Case study notes: market structures",
      courseId: "eco-202",
      due: at(6, 14).toISOString(),
      priority: "low",
      notes: "",
      subtasks: [],
      completedAt: null,
    },

    // Later
    {
      id: "task-tree-project",
      title: "Binary search tree project",
      courseId: "csc-205",
      due: at(11, 23, 59).toISOString(),
      priority: "high",
      notes: "Work in pairs. Submit the code and a short README.",
      subtasks: [
        { id: "tree-1", title: "Agree the split with partner", done: false },
        { id: "tree-2", title: "Insert and search", done: false },
        { id: "tree-3", title: "Delete", done: false },
        { id: "tree-4", title: "Write the README", done: false },
      ],
      completedAt: null,
    },
    {
      id: "task-midterm-revision",
      title: "Revise for the midterm test",
      courseId: "mth-210",
      due: at(16, 9).toISOString(),
      priority: "medium",
      notes: "Covers weeks 1 to 6.",
      subtasks: [],
      completedAt: null,
    },

    // Completed today
    {
      id: "task-tutor-email",
      title: "Email tutor about the group presentation",
      courseId: "his-104",
      due: endOfToday.toISOString(),
      priority: "low",
      notes: "",
      subtasks: [],
      completedAt: completedAt.toISOString(),
    },
  ];
}
