import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The template's silky wave backgrounds. Purely decorative, sits behind a section.
 * `flip` mirrors it so repeats do not look identical.
 */
export function WaveBackdrop({ flip, className }: { flip?: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0 -z-10 overflow-hidden", className)}
    >
      <Image
        src="/template/wave-a.webp"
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
