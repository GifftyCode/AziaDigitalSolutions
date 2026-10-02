import { cn } from "@/lib/utils";

const paths = [
  "M-100 620 C 200 420, 420 760, 720 560 S 1240 300, 1560 480",
  "M-100 680 C 220 500, 460 820, 760 620 S 1260 380, 1560 560",
  "M-100 740 C 240 580, 500 880, 800 680 S 1280 460, 1560 640",
  "M-100 800 C 260 660, 540 940, 840 740 S 1300 540, 1560 720",
  "M-100 560 C 180 340, 380 700, 680 500 S 1220 220, 1560 400",
  "M-100 500 C 160 280, 340 640, 640 440 S 1200 140, 1560 320",
];

/** Flowing silk lines in the logo's ribbon colours. Pure SVG + CSS, no JS. */
export function SilkBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_at_60%_55%,#000_20%,transparent_75%)]",
        className,
      )}
    >
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full animate-drift">
        <defs>
          <linearGradient id="silk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#463859" />
            <stop offset="0.45" stopColor="#aa5843" />
            <stop offset="1" stopColor="#f58a2e" />
          </linearGradient>
        </defs>
        {paths.map((d, i) => (
          <path key={d} d={d} fill="none" stroke="url(#silk)" strokeWidth="1.2" opacity={0.12 + i * 0.05} />
        ))}
      </svg>
    </div>
  );
}
