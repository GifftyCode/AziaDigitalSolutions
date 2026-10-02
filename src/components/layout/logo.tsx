import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Logo lockup. The mark sits on a white tile so its navy details stay legible on the dark theme.
 * The wordmark is live text, so it stays sharp at any size and follows the theme.
 */
export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "grid place-items-center rounded-xl bg-white shadow-[0_0_24px_-6px_var(--azia-orange)] transition-all duration-500 ease-out-expo group-hover:shadow-[0_0_32px_-2px_var(--azia-orange)]",
          compact ? "size-10" : "size-12",
        )}
      >
        <Image
          src="/brand/azia-mark.png"
          alt=""
          width={410}
          height={640}
          priority
          className={cn("h-auto transition-all duration-500 ease-out-expo", compact ? "w-5" : "w-6")}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight text-fg">Azia</span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.26em] text-fg-muted uppercase">
          Digital Solutions
        </span>
      </span>
    </Link>
  );
}
