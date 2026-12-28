import type { Metadata } from "next";
import { ScheduleView } from "@/components/schedule/schedule-view";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <h1>Schedule</h1>
      <div className="mt-6 flex flex-col gap-6">
        <ScheduleView />
      </div>
    </>
  );
}
