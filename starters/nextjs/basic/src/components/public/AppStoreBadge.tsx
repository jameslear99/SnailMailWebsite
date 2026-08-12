import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { SITE } from "@/config/site";

export function AppStoreBadge({
  className,
  href = SITE.appStoreUrl,
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-block transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2",
        className,
      )}
      aria-label="Download Snail Mail Social on the App Store"
    >
      <Image
        src="/marketing/download-on-the-app-store.svg"
        alt="Download on the App Store"
        width={125}
        height={42}
        className="h-auto w-[115px] sm:w-[125px]"
        priority
      />
    </Link>
  );
}
