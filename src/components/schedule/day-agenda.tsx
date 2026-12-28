import { courses } from "@/lib/sample-data";
import { formatLongDate } from "@/lib/dates";
import { getAgenda, sessionKindLabels } from "@/lib/schedule";
import type { ClassSession, Task } from "@/types";
import { DeadlineButton } from "./deadline-button";

type DayAgendaProps = {
  day: Date;
  sessions: ClassSession[];
  tasks: Task[];
  now: Date;
};

/** The classes and deadlines of one day in a single list, for phones. */
export function DayAgenda({ day, sessions, tasks, now }: DayAgendaProps) {
  const agenda = getAgenda(sessions, tasks, day);

  return (
    <section aria-labelledby="agenda-title" className="rounded-xl bg-surface p-4">
      <h3 id="agenda-title" className="font-semibold">
        {formatLongDate(day)}
      </h3>
      {agenda.length === 0 ? (
        <p className="mt-2 text-muted-foreground">Nothing scheduled for this day.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {agenda.map((item) =>
            item.type === "class" ? (
              <li key={item.session.id}>
                <AgendaClass session={item.session} />
              </li>
            ) : (
              <li key={item.task.id}>
                <DeadlineButton task={item.task} now={now} isRoomy />
              </li>
            ),
          )}
        </ul>
      )}
    </section>
  );
}

function AgendaClass({ session }: { session: ClassSession }) {
  const course = courses.find(({ id }) => id === session.courseId);
  return (
    <div
      data-course={course?.color}
      className="course-tint course-border rounded-md border-l-3 px-3 py-2.5"
    >
      <p className="font-medium">{course?.code}</p>
      <p className="text-sm tabular-nums">
        {session.start}–{session.end}
      </p>
      <p className="text-sm">
        {sessionKindLabels[session.kind]} · {session.location}
      </p>
    </div>
  );
}
