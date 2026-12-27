import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

/** The frame around every page. It owns the only <main>, so pages must not render their own. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="raised fixed top-2 left-2 z-50 flex min-h-11 -translate-y-20 items-center bg-surface px-4 font-bold focus:translate-y-0"
      >
        Skip to main content
      </a>
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />
        {/* tabIndex lets the skip link move focus here. It isn't a control, so it shows no ring. */}
        <main
          id="main"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col px-4 py-6 outline-none md:px-8 md:py-8"
        >
          {children}
        </main>
      </div>
    </>
  );
}
