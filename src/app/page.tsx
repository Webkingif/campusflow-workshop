import type { Metadata } from "next";
import { TodayView } from "@/components/today/today-view";

// The title template only applies to child routes, so the home page sets its full title.
export const metadata: Metadata = { title: { absolute: "Today · CampusFlow" } };

export default function TodayPage() {
  return <TodayView />;
}
