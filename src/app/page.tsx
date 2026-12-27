import type { Metadata } from "next";
import Image from "next/image";

// The title template only applies to child routes, so the home page sets its full title.
export const metadata: Metadata = { title: { absolute: "Today · CampusFlow" } };

/**
 * Starter placeholder. This is NOT the CampusFlow dashboard.
 * The application UI is built during the workshop — start with step 1.1 in prompts/BUILD_PROMPTS.md.
 */
export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6">
      <Image
        src="/assets/logos/campusflow-logo.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="h-10 w-auto self-start dark:hidden"
      />
      <Image
        src="/assets/logos/campusflow-logo-dark.svg"
        alt="CampusFlow"
        width={334}
        height={64}
        priority
        className="hidden h-10 w-auto self-start dark:block"
      />
      <h1>CampusFlow</h1>
      <p className="max-w-prose text-muted-foreground">
        This repository holds the tools, research and assets you need to build
        CampusFlow. Open <code className="font-mono text-sm">prompts/BUILD_PROMPTS.md</code>{" "}
        and work through the steps in order.
      </p>
    </div>
  );
}
