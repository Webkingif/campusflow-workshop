import type { ReactNode } from "react";
import { LiveRegion } from "@/components/ui/live-region";
import { TaskDetailsProvider } from "@/hooks/use-task-details";
import { MainContent } from "./main-content";
import { MobileBottomNav, MobileTopBar } from "./mobile-nav";
import { SectionMarker } from "./section-marker";
import { SelectedTaskDetails } from "./selected-task-details";
import { Sidebar } from "./sidebar";
import { StorageNotice } from "./storage-notice";
import { TaskDialogs } from "./task-dialogs";
import { TimeKeeper } from "./time-keeper";

/** The frame around every page. MainContent is the only <main>, so pages must not render their own. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <TaskDetailsProvider>
      <SectionMarker />
      <TimeKeeper />
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 flex min-h-11 -translate-y-20 items-center rounded-md bg-surface px-4 font-medium focus:translate-y-0 focus:shadow-overlay"
      >
        Skip to main content
      </a>
      <div className="flex flex-1 flex-col md:flex-row">
        <MobileTopBar />
        <Sidebar />
        <MainContent>{children}</MainContent>
        <SelectedTaskDetails />
        <StorageNotice />
        <MobileBottomNav />
      </div>
      <TaskDialogs />
      <LiveRegion />
    </TaskDetailsProvider>
  );
}
