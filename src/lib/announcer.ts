export type Announcement = {
  /** Goes up by one each time, so the same words can be announced twice in a row. */
  id: number;
  text: string;
};

const NOTHING: Announcement = { id: 0, text: "" };

let current: Announcement = NOTHING;
const listeners = new Set<() => void>();

/** Tells screen reader users about a change. Keep it short: "Task completed". */
export function announce(text: string) {
  current = { id: current.id + 1, text };
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): Announcement {
  return current;
}

export function getServerSnapshot(): Announcement {
  return NOTHING;
}
