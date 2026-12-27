import type { ReactNode } from "react";

type TodayLayoutProps = {
  /** The top of the page, up to the most urgent tasks. */
  top: ReactNode;
  /** Sits between `top` and `children`, and moves to a right-hand column from 1280 px. */
  aside: ReactNode;
  children?: ReactNode;
};

/** The columns of the Today page. The skeleton shares them, so nothing jumps when tasks load. */
export function TodayLayout({ top, aside, children }: TodayLayoutProps) {
  return (
    <div className="grid w-full grid-cols-[minmax(0,45rem)] gap-6 xl:grid-cols-[minmax(0,45rem)_20rem]">
      <div className="flex flex-col gap-6">{top}</div>
      <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">{aside}</div>
      <div className="flex flex-col gap-6 xl:col-start-1">{children}</div>
    </div>
  );
}
