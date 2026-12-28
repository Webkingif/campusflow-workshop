"use client";

import { useEffect } from "react";
import { flushSync } from "react-dom";
import { focusFirst } from "@/hooks/use-task-details";
import { updateNow } from "@/lib/task-store";

const MINUTE = 60_000;

/** Keeps the time on every page right while the app stays open. It shows nothing itself. */
export function TimeKeeper() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function tick() {
      updateNowAndKeepFocus();
      clearTimeout(timer);
      // The start of the next minute.
      timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE));
    }
    // Browsers pause timers in background tabs and while the computer sleeps.
    function handleVisibilityChange() {
      if (document.visibilityState === "visible") tick();
    }

    timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE));
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}

/** A task that becomes overdue moves to another folder, which replaces the control with focus. */
function updateNowAndKeepFocus() {
  const focused = document.activeElement;
  const isCheckbox = focused instanceof HTMLInputElement;
  const taskId = focused
    ?.closest("li")
    ?.querySelector<HTMLElement>("[data-details-trigger]")?.dataset.detailsTrigger;

  flushSync(updateNow);
  if (!taskId || focused?.isConnected) return;

  const triggers = document.querySelectorAll<HTMLElement>(`[data-details-trigger="${taskId}"]`);
  focusFirst(
    [...triggers].map((trigger) =>
      isCheckbox
        ? (trigger.closest("li")?.querySelector<HTMLElement>("input[type=checkbox]") ?? null)
        : trigger,
    ),
  );
}
