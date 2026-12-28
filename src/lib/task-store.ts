import { announce } from "@/lib/announcer";
import { isSameDay } from "@/lib/dates";
import { createSampleTasks } from "@/lib/sample-data";
import {
  loadTasks,
  saveTasks,
  storageMessages,
  watchSavedTasks,
  type StorageProblem,
} from "@/lib/task-storage";
import type { NewTask, Subtask, Task } from "@/types";

export type TaskState =
  | { status: "loading" }
  | {
      status: "ready";
      tasks: Task[];
      /** The current time, to the minute. Every page shares it, so they all agree on what is overdue. */
      now: Date;
      /** Completed since the current page was opened. They keep their place in its lists. */
      keptIds: ReadonlySet<string>;
      /** What went wrong with saving, until it works again or the student dismisses it. */
      storageNotice: StorageProblem | null;
    };

type ReadyState = Extract<TaskState, { status: "ready" }>;

/** One shared object: React compares snapshots by identity. */
const LOADING: TaskState = { status: "loading" };

let state: TaskState = LOADING;
const listeners = new Set<() => void>();
/** Found when the app loaded. Then one notice is enough, instead of one after every change. */
let isStorageBlocked = false;
/** The last save failed, so the tasks on the page are newer than the saved ones. */
let hasUnsavedChanges = false;

function setState(next: TaskState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function createInitialState(now: Date): ReadyState {
  const ready = { status: "ready", now, keptIds: new Set<string>() } as const;
  const saved = loadTasks();
  if (saved.status === "loaded") return { ...ready, tasks: saved.tasks, storageNotice: null };

  const tasks = createSampleTasks(now);
  // Leave damaged data alone. It is only replaced when the student changes something.
  if (saved.status === "damaged") return { ...ready, tasks, storageNotice: "damaged" };

  isStorageBlocked = saved.status === "blocked" || !saveTasks(tasks);
  hasUnsavedChanges = isStorageBlocked;
  return { ...ready, tasks, storageNotice: isStorageBlocked ? "blocked" : null };
}

/**
 * The saved tasks, which another tab may have changed. Null when the ones on the page are the best
 * there are: a save failed here, or what is saved can't be read.
 */
function getSavedTasks(): Task[] | null {
  if (hasUnsavedChanges) return null;
  const saved = loadTasks();
  return saved.status === "loaded" ? saved.tasks : null;
}

/**
 * Every change to the tasks goes through here, so every change is saved. It starts from the saved
 * tasks and not from the ones on the page, so it can't undo what another tab has just saved.
 */
function changeTasks(
  current: ReadyState,
  change: (tasks: Task[]) => Task[],
  { now = new Date(), keptIds = current.keptIds }: Partial<Pick<ReadyState, "now" | "keptIds">> = {},
) {
  const tasks = change(getSavedTasks() ?? current.tasks);
  let storageNotice: StorageProblem | null = null;
  hasUnsavedChanges = !saveTasks(tasks);
  if (!hasUnsavedChanges) isStorageBlocked = false;
  else storageNotice = isStorageBlocked ? current.storageNotice : "save-failed";

  setState({ status: "ready", tasks, now, keptIds, storageNotice });
}

/** Shows what another tab has saved. */
function showSavedTasks() {
  if (state.status === "loading") return;
  const tasks = getSavedTasks();
  if (tasks) setState({ ...state, tasks, now: new Date(), storageNotice: null });
}

/** Announces a change to the tasks, and says so if it couldn't be saved. */
export function announceChange(text: string) {
  const hasFailed = state.status === "ready" && state.storageNotice === "save-failed";
  announce(hasFailed ? `${text}. ${storageMessages["save-failed"]}` : text);
}

export function dismissStorageNotice() {
  if (state.status === "loading" || state.storageNotice === null) return;
  setState({ ...state, storageNotice: null });
}

/**
 * React only subscribes in the browser, after hydration. That makes this the safe place to read
 * the clock and the saved tasks: prerendered pages never get here, so they depend on neither.
 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (state.status === "loading") {
    const initial = createInitialState(new Date());
    setState(initial);
    // For as long as the app is open, like the store itself.
    watchSavedTasks(showSavedTasks);
    if (initial.storageNotice) announce(storageMessages[initial.storageNotice]);
  }
  return () => {
    listeners.delete(listener);
  };
}

/** Adds an open task and returns its id. The caller uses `announceChange`, once the form has closed. */
export function addTask(newTask: NewTask): string {
  const now = new Date();
  const id = createId("task", now);
  if (state.status === "ready") {
    const task: Task = { ...newTask, id, subtasks: [], completedAt: null };
    changeTasks(state, (tasks) => [...tasks, task], { now });
  }
  return id;
}

/** Changes what the form can edit. Like `addTask`, the caller announces it. */
export function updateTask(id: string, changes: NewTask) {
  if (state.status === "loading") return;
  changeTasks(state, (tasks) =>
    tasks.map((task) => (task.id === id ? { ...task, ...changes } : task)),
  );
}

/** Deletes a task for good. Like `addTask`, the caller announces it. */
export function deleteTask(id: string) {
  if (state.status === "loading") return;
  changeTasks(state, (tasks) => tasks.filter((task) => task.id !== id));
}

/** Completes or reopens a task. */
export function setTaskDone(id: string, done: boolean) {
  if (state.status === "loading") return;

  const now = new Date();
  const completedAt = done ? now.toISOString() : null;
  const keptIds = new Set(state.keptIds);
  if (done) keptIds.add(id);
  else keptIds.delete(id);

  changeTasks(
    state,
    (tasks) => tasks.map((task) => (task.id === id ? { ...task, completedAt } : task)),
    { now, keptIds },
  );
  announceChange(done ? "Task completed" : "Task reopened");
}

/** Adds an open subtask at the end of the list. */
export function addSubtask(taskId: string, title: string) {
  const id = createId("subtask", new Date());
  changeSubtasks(taskId, (subtasks) => [...subtasks, { id, title, done: false }]);
  announceChange("Subtask added");
}

/** Completes or reopens a subtask. The task itself stays as it is. */
export function setSubtaskDone(taskId: string, id: string, done: boolean) {
  changeSubtasks(taskId, (subtasks) =>
    subtasks.map((subtask) => (subtask.id === id ? { ...subtask, done } : subtask)),
  );
  announceChange(done ? "Subtask completed" : "Subtask reopened");
}

export function deleteSubtask(taskId: string, id: string) {
  changeSubtasks(taskId, (subtasks) => subtasks.filter((subtask) => subtask.id !== id));
  announceChange("Subtask deleted");
}

function changeSubtasks(taskId: string, change: (subtasks: Subtask[]) => Subtask[]) {
  if (state.status === "loading") return;
  changeTasks(state, (tasks) =>
    tasks.map((task) =>
      task.id === taskId ? { ...task, subtasks: change(task.subtasks) } : task,
    ),
  );
}

/** Not crypto.randomUUID: it is missing when a phone opens the dev server over plain http. */
function createId(prefix: string, now: Date): string {
  return `${prefix}-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Call it every minute. On a new day, tasks completed the day before leave their old place. */
export function updateNow() {
  if (state.status === "loading") return;
  const now = new Date();
  const keptIds = isSameDay(state.now, now) ? state.keptIds : new Set<string>();
  setState({ ...state, now, keptIds });
}

/** Lets completed tasks leave their old place. Call it when a page with task lists is hidden. */
export function releaseKeptTasks() {
  if (state.status === "loading" || state.keptIds.size === 0) return;
  setState({ ...state, keptIds: new Set() });
}

export function getSnapshot(): TaskState {
  return state;
}

export function getServerSnapshot(): TaskState {
  return LOADING;
}
