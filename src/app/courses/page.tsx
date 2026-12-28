import type { Metadata } from "next";
import { CoursesView } from "@/components/courses/courses-view";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <div className="flex w-full max-w-180 flex-col gap-6">
      <h1>Courses</h1>
      <CoursesView />
    </div>
  );
}
