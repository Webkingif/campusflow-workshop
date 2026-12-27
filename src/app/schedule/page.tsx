import type { Metadata } from "next";
import { ScheduleView } from "@/components/schedule/schedule-view";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <h1>Schedule</h1>
      <p className="mt-2 md:hidden">
        The weekly schedule needs a wider screen for now. Open it on a tablet or laptop.
      </p>
      <div className="mt-6 hidden flex-col gap-6 md:flex">
        <ScheduleView />
      </div>
    </>
  );
}
