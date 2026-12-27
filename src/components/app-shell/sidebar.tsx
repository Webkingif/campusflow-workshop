"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusIcon } from "@heroicons/react/20/solid";
import { useTaskDetails } from "@/hooks/use-task-details";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";
import { mainNavItems, settingsNavItem, type NavItem } from "./nav-items";

/** Hidden on phones, a 64 px icon rail from 768 px, and 240 px wide from 1024 px. */
export function Sidebar() {
  const { openDialog } = useTaskDetails();

  return (
    <div className="sticky top-0 hidden h-dvh w-16 shrink-0 flex-col gap-5 overflow-y-auto bg-surface p-2 md:flex lg:w-60 lg:p-4">
      <div className="flex min-h-11 items-center justify-center gap-3 lg:justify-start">
        <Brand nameClassName="sr-only lg:not-sr-only" />
      </div>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => openDialog({ type: "add" }, event.currentTarget)}
        className="key-button flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 font-medium"
      >
        <PlusIcon className="size-5" aria-hidden="true" />
        <span className="sr-only lg:not-sr-only">Add task</span>
      </button>

      <nav aria-label="Main" className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col gap-1">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <SidebarLink item={item} />
            </li>
          ))}
          <li className="mt-auto pt-4">
            <SidebarLink item={settingsNavItem} />
          </li>
        </ul>
      </nav>
    </div>
  );
}

function SidebarLink({ item }: { item: NavItem }) {
  const isActive = usePathname() === item.href;
  const Icon = isActive ? item.activeIcon : item.icon;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-12 items-center justify-center gap-3 rounded-lg transition-colors lg:justify-start lg:px-2",
        isActive ? "bg-background font-semibold" : "hover:bg-surface-muted",
      )}
    >
      <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-md", item.tile)}>
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className="sr-only lg:not-sr-only">{item.label}</span>
    </Link>
  );
}
