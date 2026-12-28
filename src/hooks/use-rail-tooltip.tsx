"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

type Tip = { element: HTMLElement; label: string; top: number };

/** Time to move the mouse from the icon to its tooltip. */
const HIDE_DELAY = 150;

/**
 * Tooltips for controls that show only an icon in the narrow sidebar. One shows at a time: for the
 * control under the mouse, or else for the one with keyboard focus.
 *
 * `isRail` says whether the sidebar is narrow now. Controls keep their own accessible names, so the
 * tooltip is hidden from screen readers.
 */
export function useRailTooltip(isRail: () => boolean) {
  const [hovered, setHovered] = useState<Tip | null>(null);
  const [focused, setFocused] = useState<Tip | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tip = hovered ?? focused;
  const isShown = tip !== null;

  function hide() {
    clearTimeout(timerRef.current);
    setHovered(null);
    setFocused(null);
  }

  function hideHoveredSoon() {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setHovered(null), HIDE_DELAY);
  }

  /** The sidebar scrolls in short windows, and the tooltip isn't inside it. */
  function followScroll() {
    const move = (tip: Tip | null) => tip && { ...tip, top: getMiddle(tip.element) };
    setHovered(move);
    setFocused(move);
  }

  useEffect(() => {
    if (!isShown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // The first Escape is only for the tooltip, not for the task details.
      event.preventDefault();
      hide();
    };
    // Capture runs before the details panel, which also listens on the document.
    document.addEventListener("keydown", onKeyDown, { capture: true });
    // A wider window can turn the narrow sidebar into the wide one.
    window.addEventListener("resize", hide);
    return () => {
      document.removeEventListener("keydown", onKeyDown, { capture: true });
      window.removeEventListener("resize", hide);
    };
  }, [isShown]);

  /** Spread these on each control. */
  const getTipProps = (label: string) => ({
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "touch" || !isRail()) return;
      clearTimeout(timerRef.current);
      setHovered(toTip(event.currentTarget, label));
    },
    onPointerLeave: hideHoveredSoon,
    onFocus: (event: FocusEvent<HTMLElement>) => {
      // Not after a click, which also moves focus.
      if (event.currentTarget.matches(":focus-visible") && isRail()) {
        setFocused(toTip(event.currentTarget, label));
      }
    },
    onBlur: () => setFocused(null),
  });

  const tooltip: ReactNode = tip ? (
    <div
      aria-hidden="true"
      data-rail-tooltip
      // Stays while the mouse is on it. The padding closes the gap to the icon.
      onPointerEnter={() => clearTimeout(timerRef.current)}
      onPointerLeave={hideHoveredSoon}
      className="fixed left-14 -translate-y-1/2 pl-3"
      style={{ top: tip.top }}
    >
      <div className="rounded-md border border-border-strong bg-surface px-3 py-1.5 text-sm font-medium whitespace-nowrap shadow-overlay">
        {tip.label}
      </div>
    </div>
  ) : null;

  return { tooltip, getTipProps, hide, followScroll };
}

function toTip(element: HTMLElement, label: string): Tip {
  return { element, label, top: getMiddle(element) };
}

function getMiddle(element: HTMLElement): number {
  const { top, height } = element.getBoundingClientRect();
  return top + height / 2;
}
