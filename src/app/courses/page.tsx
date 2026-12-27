import type { Metadata } from "next";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <>
      <h1>Courses</h1>
      <p className="mt-2 max-w-prose">Each course will appear here with its class times and open tasks.</p>
    </>
  );
}
