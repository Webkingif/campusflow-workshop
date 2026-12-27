import type { Metadata } from "next";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <h1>Schedule</h1>
      <p className="mt-2 max-w-prose">Your classes and deadlines for the week will appear here.</p>
    </>
  );
}
