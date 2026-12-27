import type { Metadata } from "next";
import { Arimo, Jersey_15 } from "next/font/google";
import { AppShell } from "@/components/app-shell/app-shell";
import "./globals.css";

// Typography: see context/ui-context.md.
const arimo = Arimo({
  variable: "--font-arimo",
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${arimo.variable} ${jersey.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
