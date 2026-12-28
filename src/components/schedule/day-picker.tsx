import { formatShortDate, isSameDay } from "@/lib/dates";
import { cn } from "@/lib/utils";

type DayPickerProps = {
  days: Date[];
  selectedIndex: number;
  now: Date;
  onSelect: (index: number) => void;
};

/** Seven day buttons in a row, for phones. */
export function DayPicker({ days, selectedIndex, now, onSelect }: DayPickerProps) {
  return (
    // Reaches past the card below on the smallest phones: at 320 px, a button is just over 44 px.
    <div role="group" aria-label="Day" className="-mx-3 grid grid-cols-7 min-[22.5rem]:-mx-0.5">
      {days.map((day, index) => {
        const isSelected = index === selectedIndex;
        const isToday = isSameDay(day, now);
        return (
          <button
            key={day.toISOString()}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(index)}
            className="group cursor-pointer rounded-lg px-0.5"
          >
            <span
              className={cn(
                "flex h-16 flex-col items-center justify-center rounded-md leading-5",
                isSelected
                  ? // High-contrast mode has its own colours for what is selected.
                    "bg-primary text-primary-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none"
                  : "bg-surface group-hover:bg-surface-muted",
              )}
            >
              <span className="text-sm">{formatShortDate(day).slice(0, 3)} </span>
              <span className="font-semibold tabular-nums">{day.getDate()}</span>
              {/* Always there, so the numbers of all days line up. */}
              <span
                aria-hidden="true"
                className={cn("mt-0.5 size-1.5 rounded-full", isToday && "bg-current forced-color-adjust-none")}
              />
              {isToday ? <span className="sr-only">, today</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
