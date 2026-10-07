"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { cn } from "@/lib/utils";

const statements = [
  {
    label: "Vision",
    index: "01",
    text: "To be the digital partner that African businesses choose first, and that the world respects for the quality of what we build.",
  },
  {
    label: "Mission",
    index: "02",
    text: "To turn ambitious ideas into reliable digital products, with honest advice, clear communication and support that lasts well beyond launch.",
  },
];

/** One full-width statement. A huge outlined word drifts sideways as you scroll while the text lights up word by word. */
function Statement({ label, index, text, flip }: (typeof statements)[number] & { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], flip ? ["18%", "-18%"] : ["-18%", "18%"]);
  const line = useTransform(scrollYProgress, [0.15, 0.5], [0, 1]);

  return (
    <div ref={ref} className="relative overflow-hidden border-t border-border py-20 md:py-32">
      <motion.span
        aria-hidden
        style={{ x, WebkitTextStroke: "1.5px rgb(255 255 255 / 0.12)" }}
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 font-display text-[clamp(7rem,24vw,22rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-transparent select-none",
          flip ? "right-0" : "left-0",
        )}
      >
        {label.toUpperCase()}
      </motion.span>

      <div className="relative container-page">
        <div className={cn("max-w-2xl", flip ? "md:ml-auto" : "")}>
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold tracking-[0.2em] text-orange tabular-nums">
              {index}
            </span>
            <motion.span style={{ scaleX: line }} className="h-px w-24 origin-left bg-gradient-brand" />
            <h2 className="font-display text-sm font-semibold tracking-[0.3em] uppercase">{label}</h2>
          </div>
          <ScrollWords
            text={text}
            className="mt-8 font-display text-2xl leading-[1.35] font-medium tracking-tight md:text-4xl"
          />
        </div>
      </div>
    </div>
  );
}

/** Vision and Mission as two sweeping editorial statements instead of boxed cards. */
export function VisionMission() {
  return (
    <Section className="overflow-hidden !py-12 md:!py-20">
      <SectionBackdrop tone="metal" opacity={0.16} />
      <div>
        {statements.map((s, i) => (
          <Statement key={s.label} {...s} flip={i === 1} />
        ))}
        <div className="border-t border-border" />
      </div>
    </Section>
  );
}
