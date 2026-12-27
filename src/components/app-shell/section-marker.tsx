"use client";

import { usePathname } from "next/navigation";
import { mainNavItems, settingsNavItem } from "./nav-items";

/** Tells globals.css which section is open, so the page canvas can take its colour. */
export function SectionMarker() {
  const pathname = usePathname();
  const item = [...mainNavItems, settingsNavItem].find(({ href }) => href === pathname);
  return <span hidden data-section={item?.section ?? "today"} />;
}
