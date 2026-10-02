import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Logo lockup on a transparent background.
 * Uses the dark-theme mark (navy lifted to a soft periwinkle so it stays visible on black).
 * The wordmark is live text, so it stays sharp at any size.
 */
export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Image
        src="/brand/azia-mark-dark.png"
        alt=""
        width={512}
        height={800}
        priority
        className={cn(
          "w-auto drop-shadow-[0_0_14px_rgb(245_138_46/0.35)] transition-all duration-500 ease-out-expo group-hover:scale-105",
          compact ? "h-10" : "h-14",
        )}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-bold tracking-tight text-white">Azia</span>
        <span className="mt-1.5 text-[0.7rem] font-semibold tracking-[0.2em] whitespace-nowrap text-white/85 uppercase">
          Digital Solutions
        </span>
      </span>
    </Link>
  );
}
