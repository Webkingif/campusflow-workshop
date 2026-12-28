"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  PlusIcon,
} from "@heroicons/react/20/solid";
import { useRef, useState, type ComponentProps } from "react";
import { useRailTooltip } from "@/hooks/use-rail-tooltip";
import { useTaskDetails } from "@/hooks/use-task-details";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";
import { mainNavItems, settingsNavItem, type NavItem } from "./nav-items";

/** The width of the icon rail: w-16. */
const RAIL_WIDTH = 64;

/**
 * Hidden on phones and a 64 px icon rail from 768 px. From 1024 px it is 240 px wide, or the same
 * rail when it is collapsed.
 */
export function Sidebar() {
  const { openDialog } = useTaskDetails();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { tooltip, getTipProps, hide, followScroll } = useRailTooltip(
    () => sidebarRef.current?.offsetWidth === RAIL_WIDTH,
  );
  const labelStyles = cn("sr-only", !isCollapsed && "lg:not-sr-only");
  const toggleLabel = isCollapsed ? "Expand sidebar" : "Collapse sidebar";
  const ToggleIcon = isCollapsed ? ChevronDoubleRightIcon : ChevronDoubleLeftIcon;

  return (
    <div
      ref={sidebarRef}
      onScroll={followScroll}
      // Whatever was pressed, its tooltip has done its job.
      onClick={hide}
      className={cn(
        // Above the page, for the tooltips that reach over it.
        "sticky top-0 z-30 hidden h-dvh w-16 shrink-0 flex-col gap-5 overflow-y-auto bg-surface p-2 md:flex",
        !isCollapsed && "lg:w-60 lg:p-4",
      )}
    >
      <div
        className={cn(
          "flex shrink-0 flex-col items-center gap-3",
          !isCollapsed && "lg:flex-row lg:justify-between",
        )}
      >
        <div className="flex min-h-11 items-center gap-3">
          <Brand nameClassName={labelStyles} />
        </div>
        <button
          type="button"
          aria-expanded={!isCollapsed}
          aria-label={toggleLabel}
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          {...getTipProps(toggleLabel)}
          className={cn(
            "hidden size-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-surface-muted lg:flex",
            !isCollapsed && "lg:-mr-2",
          )}
        >
          <ToggleIcon className="size-5" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => openDialog({ type: "add" }, event.currentTarget)}
        {...getTipProps("Add task")}
        className="key-button flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 font-medium"
      >
        <PlusIcon className="size-5" aria-hidden="true" />
        <span className={labelStyles}>Add task</span>
      </button>

      <nav aria-label="Main" className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col gap-1">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <SidebarLink
                item={item}
                isCollapsed={isCollapsed}
                {...getTipProps(item.label)}
              />
            </li>
          ))}
          <li className="mt-auto pt-4">
            <SidebarLink
              item={settingsNavItem}
              isCollapsed={isCollapsed}
              {...getTipProps(settingsNavItem.label)}
            />
          </li>
        </ul>
      </nav>
      {tooltip}
    </div>
  );
}

type SidebarLinkProps = Omit<ComponentProps<typeof Link>, "href" | "className" | "children"> & {
  item: NavItem;
  isCollapsed: boolean;
};

function SidebarLink({ item, isCollapsed, ...props }: SidebarLinkProps) {
  const isActive = usePathname() === item.href;
  const Icon = isActive ? item.activeIcon : item.icon;

  return (
    <Link
      {...props}
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-12 items-center justify-center gap-3 rounded-lg transition-colors",
        !isCollapsed && "lg:justify-start lg:px-2",
        isActive ? "bg-background font-semibold" : "hover:bg-surface-muted",
      )}
    >
      <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-md", item.tile)}>
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className={cn("sr-only", !isCollapsed && "lg:not-sr-only")}>{item.label}</span>
    </Link>
  );
}
