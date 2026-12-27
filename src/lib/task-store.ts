import { announce } from "@/lib/announcer";
import { createSampleTasks } from "@/lib/sample-data";
import type { Task } from "@/types";

export type TaskState =
  | { status: "loading" }
  | {
      status: "ready";
      tasks: Task[];
      /** When the tasks last changed. Every page shares it, so they all group tasks the same way. */
      now: Date;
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
    setState({ status: "ready", tasks: createSampleTasks(now), now });
  }
  return () => {
    listeners.delete(listener);
  };
}

/** Completes or reopens a task. */
export function setTaskDone(id: string, done: boolean) {
  if (state.status === "loading") return;

  // Updating `now` too keeps the groups right when the app has been open since yesterday.
  const now = new Date();
  const completedAt = done ? now.toISOString() : null;
  setState({
    status: "ready",
    tasks: state.tasks.map((task) => (task.id === id ? { ...task, completedAt } : task)),
    now,
  });
  announce(done ? "Task completed" : "Task reopened");
}

export function getSnapshot(): TaskState {
  return state;
}

export function getServerSnapshot(): TaskState {
  return LOADING;
}
