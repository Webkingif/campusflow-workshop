import type { Metadata, Viewport } from "next";
import { Jersey_15, Rubik } from "next/font/google";
import { AppShell } from "@/components/app-shell/app-shell";
import "./globals.css";

// Typography: see context/ui-context.md.
const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

// Jersey 15 has a single weight, so never pair it with font-semibold or font-bold.
const jersey = Jersey_15({
  variable: "--font-jersey",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "CampusFlow", template: "%s · CampusFlow" },
  description: "A calm task and schedule companion for students.",
};

// Lets the page reach the screen edges, so env(safe-area-inset-*) has real values on phones.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rubik.variable} ${jersey.variable} h-full scroll-pb-40 md:scroll-pb-0`}
    >
      <body className="flex min-h-full flex-col pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
