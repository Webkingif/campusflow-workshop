import { createSampleTasks } from "@/lib/sample-data";
import type { Task } from "@/types";

export type TaskState =
  | { status: "loading" }
  | {
      status: "ready";
      tasks: Task[];
      /** When the store started. It stays fixed, so every page groups tasks the same way. */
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

export function getSnapshot(): TaskState {
  return state;
}

export function getServerSnapshot(): TaskState {
  return LOADING;
}
