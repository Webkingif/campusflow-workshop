import Image from "next/image";
import { cn } from "@/lib/utils";

/** Logo mark and name. The mark is decorative because the name is always in the text. */
export function Brand({ nameClassName }: { nameClassName?: string }) {
  return (
    <>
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
      <span className={cn("text-lg font-semibold", nameClassName)}>CampusFlow</span>
    </>
  );
}
