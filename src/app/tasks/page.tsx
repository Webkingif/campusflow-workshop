import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <>
      <h1>Tasks</h1>
      <p className="mt-2 max-w-prose">All your coursework will be listed here, whatever the course or due date.</p>
    </>
  );
}
