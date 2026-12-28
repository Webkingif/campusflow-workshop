"use client";

import { TrashIcon } from "@heroicons/react/20/solid";
import { useId, useRef, useState, type RefObject, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, getErrorProps } from "@/components/ui/field";
import { controlStyles } from "@/components/ui/select";
import { announce } from "@/lib/announcer";
import { validateSubtaskTitle } from "@/lib/task-form";
import { addSubtask, deleteSubtask, setSubtaskDone } from "@/lib/task-store";
import { subtaskProgress } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

/** The subtasks of one task, with controls to add, tick and delete them. */
export function SubtaskList({ task }: { task: Task }) {
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const progress = subtaskProgress(task);

  function handleDelete(id: string, index: number) {
    // Update the page now, so focus can go to a button that is still there.
    flushSync(() => deleteSubtask(task.id, id));
    const buttons = listRef.current?.querySelectorAll<HTMLElement>("button");
    // The next one has taken this place. After the last one, use the one before it.
    (buttons?.[index] ?? buttons?.[index - 1] ?? inputRef.current)?.focus();
  }

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold">Subtasks</h3>
        {progress ? (
          <p className="text-sm text-muted-foreground tabular-nums">{progress}</p>
        ) : null}
      </div>

      {task.subtasks.length > 0 ? (
        <ul ref={listRef} className="mt-1">
          {task.subtasks.map((subtask, index) => (
            <li key={subtask.id} className="flex items-start gap-2">
              <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-start gap-3 py-2.5">
                <span className="flex h-6 items-center">
                  <Checkbox
                    checked={subtask.done}
                    onChange={(event) =>
                      setSubtaskDone(task.id, subtask.id, event.currentTarget.checked)
                    }
                  />
                </span>
                <span className="min-w-0 wrap-anywhere">
                  <span className={cn(subtask.done && "strike-line")}>{subtask.title}</span>
                </span>
              </label>
              <button
                type="button"
                aria-label={`Delete subtask: ${subtask.title}`}
                onClick={() => handleDelete(subtask.id, index)}
                className="-mr-3 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-danger"
              >
                <TrashIcon className="size-5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <AddSubtaskForm taskId={task.id} inputRef={inputRef} />
    </section>
  );
}

type AddSubtaskFormProps = {
  taskId: string;
  inputRef: RefObject<HTMLInputElement | null>;
};

function AddSubtaskForm({ taskId, inputRef }: AddSubtaskFormProps) {
  const id = useId();
  const [title, setTitle] = useState("");
  // No error while the student is still typing for the first time.
  const [showError, setShowError] = useState(false);
  const error = showError ? validateSubtaskTitle(title) : undefined;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = inputRef.current;
    const found = validateSubtaskTitle(title);

    if (found) {
      flushSync(() => setShowError(true));
      // Enter was pressed in the field: focus won't move, so nothing would be read out.
      if (document.activeElement === input) announce(found);
    } else {
      flushSync(() => {
        addSubtask(taskId, title.trim());
        setTitle("");
        setShowError(false);
      });
    }

    // Ready for the next one. The longer list may have pushed the field out of view.
    input?.focus();
    event.currentTarget.scrollIntoView({ block: "nearest" });
  }

  return (
    // noValidate: our own message replaces the browser's.
    <form noValidate onSubmit={handleSubmit} className="mt-3 scroll-my-6">
      <Field id={id} label="Add a subtask" error={error}>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            id={id}
            type="text"
            required
            autoComplete="off"
            enterKeyHint="done"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={controlStyles}
            {...getErrorProps(id, error)}
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 cursor-pointer rounded-md bg-surface-muted px-4 font-medium hover:bg-border"
          >
            Add
          </button>
        </div>
      </Field>
    </form>
  );
}
