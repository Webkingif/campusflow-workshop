"use client";

import { useId, useRef, useState, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { Field, getErrorProps } from "@/components/ui/field";
import { controlStyles, Select } from "@/components/ui/select";
import { announce } from "@/lib/announcer";
import { courses } from "@/lib/sample-data";
import {
  toNewTask,
  validateTaskForm,
  type TaskFormErrors,
  type TaskFormValues,
} from "@/lib/task-form";
import { priorityLabels } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { NewTask, Priority } from "@/types";

type TaskFormProps = {
  initialValues: TaskFormValues;
  submitLabel: string;
  /** Called only when every field is valid. */
  onSubmit: (task: NewTask) => void;
  onCancel: () => void;
};

/** In the order they appear, to find the first one with an error. */
const fieldNames = ["title", "courseId", "due", "priority", "notes"] as const;

const priorities: Priority[] = ["low", "medium", "high"];

/** The fields of a task. The first field takes focus when the dialog around this opens. */
export function TaskForm({ initialValues, submitLabel, onSubmit, onCancel }: TaskFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();
  const [values, setValues] = useState(initialValues);
  // No errors while the student is still filling in the form for the first time.
  const [showErrors, setShowErrors] = useState(false);
  const errors: TaskFormErrors = showErrors ? validateTaskForm(values) : {};

  function change(changes: Partial<TaskFormValues>) {
    setValues((current) => ({ ...current, ...changes }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateTaskForm(values);
    const firstInvalid = fieldNames.find((name) => found[name]);
    if (!firstInvalid) {
      onSubmit(toNewTask(values));
      return;
    }

    // Show the messages first, so they are read out together with the field that gets focus.
    flushSync(() => setShowErrors(true));
    const control = formRef.current?.elements.namedItem(firstInvalid);
    if (!(control instanceof HTMLElement)) return;
    // Enter was pressed in this field: focus won't move, so nothing would be read out.
    if (control === document.activeElement) announce(found[firstInvalid] ?? "");
    control.focus();
  }

  return (
    // noValidate: our own messages replace the browser's.
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Field id={`${id}-title`} label="Title" error={errors.title}>
        <input
          id={`${id}-title`}
          name="title"
          type="text"
          required
          autoComplete="off"
          value={values.title}
          onChange={(event) => change({ title: event.target.value })}
          className={controlStyles}
          {...getErrorProps(`${id}-title`, errors.title)}
        />
      </Field>

      <Field id={`${id}-courseId`} label="Course" isOptional>
        <Select
          id={`${id}-courseId`}
          name="courseId"
          value={values.courseId}
          onChange={(event) => change({ courseId: event.target.value })}
        >
          <option value="">No course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.code} · {course.title}
            </option>
          ))}
        </Select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-[3fr_2fr]">
        <Field id={`${id}-due`} label="Due date and time" error={errors.due}>
          <input
            id={`${id}-due`}
            name="due"
            type="datetime-local"
            required
            // Keeps the year to four digits.
            max="9999-12-31T23:59"
            value={values.due}
            onChange={(event) => change({ due: event.target.value })}
            className={cn(controlStyles, "scheme-light-dark tabular-nums")}
            {...getErrorProps(`${id}-due`, errors.due)}
          />
        </Field>

        <Field id={`${id}-priority`} label="Priority">
          <Select
            id={`${id}-priority`}
            name="priority"
            value={values.priority}
            onChange={(event) => change({ priority: event.target.value as Priority })}
          >
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priorityLabels[priority]}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field id={`${id}-notes`} label="Notes" isOptional error={errors.notes}>
        <textarea
          id={`${id}-notes`}
          name="notes"
          rows={4}
          value={values.notes}
          onChange={(event) => change({ notes: event.target.value })}
          className={cn(controlStyles, "resize-y")}
          {...getErrorProps(`${id}-notes`, errors.notes)}
        />
      </Field>

      <div className="flex justify-end gap-3 pt-1 pb-1">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-11 cursor-pointer rounded-md px-4 font-medium hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button type="submit" className="key-button min-h-11 cursor-pointer px-5 font-medium">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
