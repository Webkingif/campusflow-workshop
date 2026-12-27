import type { ReactNode } from "react";
import { MobileBottomNav, MobileTopBar } from "./mobile-nav";
import { SectionMarker } from "./section-marker";
import { Sidebar } from "./sidebar";

/** The frame around every page. It owns the only <main>, so pages must not render their own. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SectionMarker />
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 flex min-h-11 -translate-y-20 items-center rounded-md bg-surface px-4 font-medium focus:translate-y-0 focus:shadow-overlay"
      >
        Skip to main content
      </a>
      <div className="flex flex-1 flex-col md:flex-row">
        <MobileTopBar />
        <Sidebar />
        {/*
         * On phones, the bottom padding clears the bottom bar and the Add button.
         * tabIndex lets the skip link move focus here. It isn't a control, so it shows no ring.
         */}
        <main
          id="main"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col px-4 pt-6 pb-[calc(9.5rem+env(safe-area-inset-bottom))] outline-none md:px-8 md:py-8"
        >
          {children}
        </main>
        <MobileBottomNav />
      </div>
    </>
  );
}
