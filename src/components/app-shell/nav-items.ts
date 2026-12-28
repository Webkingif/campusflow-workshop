import type { ComponentType, SVGProps } from "react";
import {
  AcademicCapIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  Cog6ToothIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";
import {
  AcademicCapIcon as AcademicCapIconSolid,
  CalendarDaysIcon as CalendarDaysIconSolid,
  CheckCircleIcon as CheckCircleIconSolid,
  Cog6ToothIcon as Cog6ToothIconSolid,
  HomeIcon as HomeIconSolid,
} from "@heroicons/react/24/solid";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type NavItem = {
  href: "/" | "/tasks" | "/schedule" | "/courses" | "/settings";
  label: string;
  icon: Icon;
  /** Shown when the item is the current page. */
  activeIcon: Icon;
  /** Sets the page canvas colour. Matches the data-section rules in globals.css. */
  section: "today" | "tasks" | "schedule" | "courses" | "settings";
  /** The colour behind the icon. */
  tile: string;
};

export const mainNavItems: NavItem[] = [
  {
    href: "/",
    label: "Today",
    icon: HomeIcon,
    activeIcon: HomeIconSolid,
    section: "today",
    tile: "bg-sun",
  },
  {
    href: "/tasks",
    label: "Tasks",
    icon: CheckCircleIcon,
    activeIcon: CheckCircleIconSolid,
    section: "tasks",
    tile: "bg-sky",
  },
  {
    href: "/schedule",
    label: "Schedule",
    icon: CalendarDaysIcon,
    activeIcon: CalendarDaysIconSolid,
    section: "schedule",
    tile: "bg-mint",
  },
  {
    href: "/courses",
    label: "Courses",
    icon: AcademicCapIcon,
    activeIcon: AcademicCapIconSolid,
    section: "courses",
    tile: "bg-lilac",
  },
];

export const settingsNavItem: NavItem = {
  href: "/settings",
  label: "Settings",
  icon: Cog6ToothIcon,
  activeIcon: Cog6ToothIconSolid,
  section: "settings",
  tile: "bg-rose",
};
