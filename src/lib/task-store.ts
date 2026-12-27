import { announce } from "@/lib/announcer";
import { createSampleTasks } from "@/lib/sample-data";
import type { NewTask, Task } from "@/types";

export type TaskState =
  | { status: "loading" }
  | {
      status: "ready";
      tasks: Task[];
      /** When the tasks last changed. Every page shares it, so they all group tasks the same way. */
      now: Date;
      /** Completed since the current page was opened. They keep their place in its lists. */
      keptIds: ReadonlySet<string>;
    };

/** One shared object: React compares snapshots by identity. */
const LOADING: TaskState = { status: "loading" };

let state: TaskState = LOADING;
const listeners = new Set<() => void>();

function setState(next: TaskState) {
  state = next;
  listeners.forEach((listener) => listener());
}

/**
 * React only subscribes in the browser, after hydration. That makes this the safe place to read
 * the clock: prerendered pages never get here, so they never depend on the current time.
 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (state.status === "loading") {
    const now = new Date();
    setState({ status: "ready", tasks: createSampleTasks(now), now, keptIds: new Set() });
  }
  return () => {
    listeners.delete(listener);
  };
}

/** Adds an open task and returns its id. The caller announces it, once the form has closed. */
export function addTask(newTask: NewTask): string {
  const now = new Date();
  // Not crypto.randomUUID: it is missing when a phone opens the dev server over plain http.
  const id = `task-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  if (state.status === "ready") {
    const task: Task = { ...newTask, id, subtasks: [], completedAt: null };
    setState({ ...state, tasks: [...state.tasks, task], now });
  }
  return id;
}

/** Completes or reopens a task. */
export function setTaskDone(id: string, done: boolean) {
  if (state.status === "loading") return;

  // Updating `now` too keeps the groups right when the app has been open since yesterday.
  const now = new Date();
  const completedAt = done ? now.toISOString() : null;
  const keptIds = new Set(state.keptIds);
  if (done) keptIds.add(id);
  else keptIds.delete(id);

  setState({
    status: "ready",
    tasks: state.tasks.map((task) => (task.id === id ? { ...task, completedAt } : task)),
    now,
    keptIds,
  });
  announce(done ? "Task completed" : "Task reopened");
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
