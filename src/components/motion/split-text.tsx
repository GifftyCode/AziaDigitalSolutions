import { cn } from "@/lib/utils";

type LineRevealProps = { children: React.ReactNode; className?: string; delay?: number };

/**
 * Masked line reveal for headlines, driven by CSS so the text appears the moment the page paints
 * (no waiting for JavaScript). Each line is its own block, so line breaks stay deliberate.
 */
export function LineReveal({ children, className, delay = 0 }: LineRevealProps) {
  return (
    <span className="block overflow-hidden pb-[0.14em]">
      <span className={cn("block line-rise", className)} style={{ ["--d" as string]: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}
