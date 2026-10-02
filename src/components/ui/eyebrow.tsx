import { cn } from "@/lib/utils";

/** Small uppercase label with the brand rule — mirrors the "OUR SERVICES" pattern in the design. */
export function Eyebrow({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-fg uppercase",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="h-px w-10 bg-gradient-brand" />
      {children}
    </p>
  );
}
