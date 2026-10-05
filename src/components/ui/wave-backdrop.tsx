import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The template's silky wave backgrounds. Purely decorative, sits behind a section.
 * `variant` picks one of the two supplied wave images; `flip` mirrors it so repeats do not look identical.
 */
export function WaveBackdrop({
  variant = "a",
  flip,
  className,
}: {
  variant?: "a" | "b";
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 -z-10 overflow-hidden", className)}
    >
      <Image
        src={`/template/wave-${variant}.webp`}
        alt=""
        fill
        sizes="100vw"
        className={cn(
          "object-cover object-top brightness-[2.2] contrast-110 grayscale",
          flip && "-scale-x-100",
        )}
      />
    </div>
  );
}
