"use client";

import { ChevronDownIcon, ExclamationCircleIcon } from "@heroicons/react/16/solid";
import { useId, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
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

const controlStyles =
  "block min-h-11 w-full min-w-0 appearance-none rounded-md border border-border-strong bg-surface px-3 py-2 aria-invalid:border-danger";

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

  function errorProps(name: keyof TaskFormValues) {
    return errors[name]
      ? { "aria-invalid": true, "aria-describedby": `${id}-${name}-error` }
      : undefined;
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
          {...errorProps("title")}
        />
      </Field>

      <Field id={`${id}-courseId`} label="Course" isOptional>
        <SelectWrapper>
          <select
            id={`${id}-courseId`}
            name="courseId"
            value={values.courseId}
            onChange={(event) => change({ courseId: event.target.value })}
            className={cn(controlStyles, "cursor-pointer pr-10")}
          >
            <option value="">No course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code} · {course.title}
              </option>
            ))}
          </select>
        </SelectWrapper>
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
            {...errorProps("due")}
          />
        </Field>

        <Field id={`${id}-priority`} label="Priority">
          <SelectWrapper>
            <select
              id={`${id}-priority`}
              name="priority"
              value={values.priority}
              onChange={(event) => change({ priority: event.target.value as Priority })}
              className={cn(controlStyles, "cursor-pointer pr-10")}
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priorityLabels[priority]}
                </option>
              ))}
            </select>
          </SelectWrapper>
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
          {...errorProps("notes")}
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

type FieldProps = {
  /** The id of the control. Its error gets the same id with "-error" added. */
  id: string;
  label: string;
  isOptional?: boolean;
  error?: string;
  children: ReactNode;
};

function Field({ id, label, isOptional = false, error, children }: FieldProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {isOptional ? (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
          <ExclamationCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SelectWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="relative scheme-light-dark">
      {children}
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  );
}
