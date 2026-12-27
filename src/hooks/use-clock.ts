"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

let now: Date | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

/** The current time, updated at the start of every minute. Null in prerendered pages. */
export function useClock(): Date | null {
  return useSyncExternalStore(subscribe, () => now, getServerSnapshot);
}

/** Runs only while a visible page uses the clock. */
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    tick();
    document.addEventListener("visibilitychange", handleVisibilityChange);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };
}

function tick() {
  now = new Date();
  clearTimeout(timer);
  timer = setTimeout(tick, MINUTE - (now.getTime() % MINUTE));
  listeners.forEach((listener) => listener());
}

/** Browsers pause timers in background tabs and while the computer sleeps. */
function handleVisibilityChange() {
  if (document.visibilityState === "visible") tick();
}

function getServerSnapshot(): null {
  return null;
}
