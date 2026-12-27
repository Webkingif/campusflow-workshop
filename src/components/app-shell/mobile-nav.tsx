"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useTaskDetails } from "@/hooks/use-task-details";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";
import { mainNavItems, settingsNavItem, type NavItem } from "./nav-items";

/** Below 768 px: logo on the left, Settings on the right. */
export function MobileTopBar() {
  const isActive = usePathname() === settingsNavItem.href;
  const Icon = isActive ? settingsNavItem.activeIcon : settingsNavItem.icon;

  return (
    <header className="bg-surface pt-[env(safe-area-inset-top)] md:hidden">
      <div className="flex items-center justify-between px-4 py-1.5">
        <div className="flex items-center gap-3">
          <Brand />
        </div>
        <Link
          href={settingsNavItem.href}
          aria-label={settingsNavItem.label}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "flex size-11 items-center justify-center rounded-md",
            isActive ? settingsNavItem.tile : "hover:bg-surface-muted",
          )}
        >
          <Icon className="size-6" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

/** Below 768 px: the floating Add button, and the bar fixed to the bottom edge. */
export function MobileBottomNav() {
  const { openDialog } = useTaskDetails();

  return (
    <div className="md:hidden">
      <div className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 rounded-lg shadow-overlay">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => openDialog({ type: "add" }, event.currentTarget)}
          aria-label="Add task"
          className="key-button flex size-14 cursor-pointer items-center justify-center"
        >
          <PlusIcon className="size-6" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 bg-surface pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]"
      >
        <ul className="grid grid-cols-4 gap-1 p-1">
          {mainNavItems.map((item) => (
            <li key={item.href}>
              <BottomNavLink item={item} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function BottomNavLink({ item }: { item: NavItem }) {
  const isActive = usePathname() === item.href;
  const Icon = isActive ? item.activeIcon : item.icon;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs",
        isActive ? "font-semibold" : "hover:bg-surface-muted",
      )}
    >
      <span
        className={cn(
          "flex h-7 w-14 items-center justify-center rounded-full transition-colors",
          isActive && item.tile,
        )}
      >
        <Icon className="size-6" aria-hidden="true" />
      </span>
      {item.label}
    </Link>
  );
}
