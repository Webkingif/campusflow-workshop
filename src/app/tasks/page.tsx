import type { Metadata } from "next";
import { TasksView } from "@/components/tasks/tasks-view";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <div className="flex w-full max-w-180 flex-col gap-6">
      <h1>Tasks</h1>
      <TasksView />
    </div>
  );
}
