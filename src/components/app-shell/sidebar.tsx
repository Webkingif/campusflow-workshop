"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlusIcon } from "@heroicons/react/20/solid";
import { cn } from "@/lib/utils";
import { mainNavItems, settingsNavItem, type NavItem } from "./nav-items";

/** Hidden on phones, a 64 px icon rail from 768 px, and 240 px wide from 1024 px. */
export function Sidebar() {
  return (
    <div className="sticky top-0 hidden h-dvh w-16 shrink-0 flex-col gap-4 overflow-y-auto border-r border-border-strong bg-surface p-2 md:flex lg:w-60 lg:p-4">
      <div className="flex min-h-11 items-center justify-center gap-3 lg:justify-start">
        <Image
          src="/assets/logos/campusflow-mark.svg"
          alt=""
          width={32}
          height={32}
          loading="eager"
          className="dark:hidden"
        />
        <Image
          src="/assets/logos/campusflow-mark-dark.svg"
          alt=""
          width={32}
          height={32}
          loading="eager"
          className="hidden dark:block"
        />
        <span className="sr-only text-lg font-bold lg:not-sr-only">CampusFlow</span>
      </div>

      {/* Opens the task form from step 4.3. It does nothing yet. */}
      <button
        type="button"
        className="raised flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 bg-primary font-bold text-primary-foreground hover:bg-primary-hover active:sunken"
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
        "flex min-h-11 items-center justify-center gap-3 lg:justify-start lg:px-3",
        isActive
          ? "sunken bg-surface-muted font-bold"
          : "border border-transparent hover:bg-surface-muted active:sunken",
      )}
    >
      <Icon className="size-6 shrink-0" aria-hidden="true" />
      <span className="sr-only lg:not-sr-only">{item.label}</span>
    </Link>
  );
}
