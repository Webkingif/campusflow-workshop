"use client";

import { useId, type ReactNode } from "react";
import { Select } from "@/components/ui/select";
import { courses } from "@/lib/sample-data";
import type { TaskFilters, TaskSort } from "@/lib/task-filters";
import { priorityLabels } from "@/lib/tasks";

type TaskFilterBarProps = {
  filters: TaskFilters;
  sort: TaskSort;
  onFiltersChange: (filters: TaskFilters) => void;
  onSortChange: (sort: TaskSort) => void;
};

export function TaskFilterBar({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: TaskFilterBarProps) {
  return (
    // The columns follow the bar's own width, which shrinks when the details panel is open.
    <div role="group" aria-label="Filter and sort" className="@container rounded-xl bg-surface p-4">
      <div className="grid gap-x-3 gap-y-4 @2xs:grid-cols-2 @xl:grid-cols-4">
        <FilterSelect
          label="Course"
          value={filters.course}
          onChange={(course) => onFiltersChange({ ...filters, course })}
        >
          <option value="all">All courses</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.code} · {course.title}
            </option>
          ))}
          <option value="none">No course</option>
        </FilterSelect>

        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) => onFiltersChange({ ...filters, status })}
        >
          <option value="open">Open</option>
          <option value="completed">Completed</option>
          <option value="all">All</option>
        </FilterSelect>

        <FilterSelect
          label="Priority"
          value={filters.priority}
          onChange={(priority) => onFiltersChange({ ...filters, priority })}
        >
          <option value="any">Any</option>
          <option value="high">{priorityLabels.high}</option>
          <option value="medium">{priorityLabels.medium}</option>
          <option value="low">{priorityLabels.low}</option>
        </FilterSelect>

        <FilterSelect label="Sort by" value={sort} onChange={onSortChange}>
          <option value="due-soonest">Due soonest</option>
          <option value="due-latest">Due latest</option>
          <option value="priority">Priority</option>
        </FilterSelect>
      </div>
    </div>
  );
}

type FilterSelectProps<Value extends string> = {
  label: string;
  value: Value;
  onChange: (value: Value) => void;
  /** Options whose values are all of type Value. */
  children: ReactNode;
};

function FilterSelect<Value extends string>({
  label,
  value,
  onChange,
  children,
}: FilterSelectProps<Value>) {
  const id = useId();

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <Select id={id} value={value} onChange={(event) => onChange(event.target.value as Value)}>
        {children}
      </Select>
    </div>
  );
}
