"use client";

import { useState, useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/announcer";

/**
 * Reads out messages from `announce()`. The app shell has one, and each modal dialog needs its
 * own, because an open dialog hides the rest of the page from screen readers.
 */
export function LiveRegion() {
  const { id, text } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // A region that appears later must not repeat an old message.
  const [firstId] = useState(id);

  return (
    <div role="status" className="sr-only">
      {id !== firstId ? <span key={id}>{text}</span> : null}
    </div>
  );
}
