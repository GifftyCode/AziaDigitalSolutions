import Image from "next/image";
import { cn } from "@/lib/utils";

const sources = {
  amber: "/placeholders/bg/amber.jpg",
  metal: "/placeholders/bg/metal.jpg",
} as const;

/**
 * Subtle photographic backdrop for a section. Fades at the top and bottom so it blends into the page,
 * stays at a low opacity so text remains the focus, and drifts very slowly for a sense of life.
 */
export function SectionBackdrop({
  tone = "amber",
  flip,
  opacity = 0.22,
  className,
}: {
  tone?: keyof typeof sources;
  flip?: boolean;
  opacity?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)]",
        className,
      )}
    >
      <div className={cn("absolute -inset-[6%] animate-drift", flip && "-scale-x-100")}>
        <Image src={sources[tone]} alt="" fill sizes="100vw" className="object-cover" style={{ opacity }} />
      </div>
    </div>
  );
}
