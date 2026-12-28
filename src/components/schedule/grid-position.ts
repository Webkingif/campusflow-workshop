import { gridEndHour, gridStartHour } from "@/lib/schedule";

/** Where a time, in minutes from midnight, is in a day column. The column is as tall as the grid. */
export function toGridPercent(minutes: number): number {
  return ((minutes - gridStartHour * 60) / ((gridEndHour - gridStartHour) * 60)) * 100;
}
