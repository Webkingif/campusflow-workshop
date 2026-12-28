import type { Metadata } from "next";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <h1>Settings</h1>
      <p className="mt-2 max-w-prose">Options for how CampusFlow works will appear here.</p>
    </>
  );
}
