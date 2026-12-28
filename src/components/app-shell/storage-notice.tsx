"use client";

import { ExclamationCircleIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { useTasks } from "@/hooks/use-tasks";
import { storageMessages } from "@/lib/task-storage";
import { dismissStorageNotice } from "@/lib/task-store";

/**
 * Says when saved tasks can't be read or written. It never blocks the page.
 * The task store announces the same words, so this is not a live region itself.
 * globals.css uses data-storage-notice to leave room for it below the page.
 */
export function StorageNotice() {
  const state = useTasks();
  if (state.status === "loading" || state.storageNotice === null) return null;

  function handleDismiss() {
    dismissStorageNotice();
    // The button is about to disappear, so give focus somewhere to go.
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <section
      aria-label="Saving"
      data-storage-notice
      // From 1024 px it is narrow enough to fit beside the details panel.
      className="fixed inset-x-4 bottom-[calc(9.25rem+env(safe-area-inset-bottom))] z-30 flex items-start gap-2 rounded-lg border border-border-strong bg-surface py-1 pr-1 pl-4 shadow-overlay transition-[opacity,translate] duration-150 ease-out md:right-auto md:bottom-6 md:left-24 md:w-md lg:left-68 lg:w-78 xl:w-md starting:translate-y-2 starting:opacity-0"
    >
      <ExclamationCircleIcon className="mt-3 size-5 shrink-0 text-danger" aria-hidden="true" />
      <p className="min-w-0 flex-1 py-2.5">{storageMessages[state.storageNotice]}</p>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={handleDismiss}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-surface-muted"
      >
        <XMarkIcon className="size-5" aria-hidden="true" />
      </button>
    </section>
  );
}
