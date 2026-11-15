"use client";

import { useId } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { modelSteps } from "@/data/journey";
import { easeOutExpo } from "@/lib/motion";

/**
 * The snake-shaped flow of six steps. Everything is laid out in one 1490 x 690 coordinate space so the cards,
 * the dashed connectors and the dots always line up, and the whole drawing scales with its container.
 */
const W = 1490;
const H = 690;
const CW = 382;
const CH = 148;

/** Top-left corner of each card. Row two runs right to left, as the flow does. */
const cards = [
  { x: 0, y: 0 },
  { x: 518, y: 0 },
  { x: 1036, y: 0 },
  { x: 777, y: 268 },
  { x: 259, y: 268 },
  { x: 518, y: 536 },
];

/** Connector between card i and card i + 1, with the dot where it enters the next card. */
const links = [
  { d: "M382 74 H518", dot: { x: 518, y: 74 } },
  { d: "M900 74 H1036", dot: { x: 1036, y: 74 } },
  { d: "M1418 74 H1444 Q1477 74 1477 107 V309 Q1477 342 1444 342 H1159", dot: { x: 1159, y: 342 } },
  { d: "M777 342 H641", dot: { x: 641, y: 342 } },
  { d: "M259 342 H173 Q140 342 140 375 V577 Q140 610 173 610 H518", dot: { x: 518, y: 610 } },
];

const STEP = 0.42;

const card: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.1 + i * STEP, duration: 0.7, ease: easeOutExpo },
  }),
};
const line: Variants = {
  hidden: { pathLength: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    transition: { delay: 0.35 + i * STEP, duration: 0.45, ease: "easeInOut" },
  }),
};
const dot: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { delay: 0.75 + i * STEP, type: "spring", stiffness: 320, damping: 16 },
  }),
};

const u = (n: number) => `calc(var(--u) * ${n})`;

function Tile({ step, size }: { step: (typeof modelSteps)[number]; size: string }) {
  return (
    <span
      className="relative shrink-0 overflow-hidden bg-[#eceefb]"
      style={{ width: size, height: size, borderRadius: `calc(${size} * 0.17)` }}
    >
      <Image
        src={step.image.src}
        alt={step.image.alt}
        fill
        sizes="120px"
        className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
      />
    </span>
  );
}

/** Desktop: the full flow. */
function Flow() {
  const reduce = useReducedMotion();
  const uid = useId();
  return (
    <div className="[container-type:inline-size]">
      <motion.div
        initial={reduce ? "visible" : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative"
        style={{ ["--u" as string]: "calc(100cqw / 1490)", aspectRatio: `${W} / ${H}` }}
      >
        <ul aria-label="How we work, in six steps" className="absolute inset-0">
          {cards.map((c, i) => {
            const s = modelSteps[i];
            return (
              <motion.li
                key={s.id}
                variants={card}
                custom={i}
                className="group/card absolute list-none"
                style={{
                  left: `${(c.x / W) * 100}%`,
                  top: `${(c.y / H) * 100}%`,
                  width: `${(CW / W) * 100}%`,
                  height: `${(CH / H) * 100}%`,
                }}
              >
                <div
                  className="flex h-full items-center bg-white shadow-[0_24px_50px_-28px_rgb(0_0_0/0.8)] transition-[transform,box-shadow] duration-300 group-hover/card:-translate-y-1 group-hover/card:shadow-[0_34px_60px_-26px_rgb(232_69_42/0.55)]"
                  style={{ borderRadius: u(26), paddingLeft: u(22), gap: u(26) }}
                >
                  <Tile step={s} size={u(104)} />
                  <span className="leading-tight" style={{ fontSize: u(31) }}>
                    <span className="block font-semibold text-[#c4361d]">{s.label}</span>
                    <span className="mt-[0.2em] block text-[#14163a]">{s.sub}</span>
                  </span>
                  <span className="sr-only">{s.summary}</span>
                </div>
              </motion.li>
            );
          })}
        </ul>

        <svg
          aria-hidden
          viewBox={`0 0 ${W} ${H}`}
          className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
        >
          <defs>
            {links.map((l, i) => (
              <mask key={i} id={`${uid}-m${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                <motion.path d={l.d} fill="none" stroke="#fff" strokeWidth="18" variants={line} custom={i} />
              </mask>
            ))}
          </defs>
          {links.map((l, i) => (
            <path
              key={i}
              d={l.d}
              fill="none"
              stroke="rgb(255 255 255 / 0.6)"
              strokeWidth="1.5"
              strokeDasharray="5 6"
              vectorEffect="non-scaling-stroke"
              mask={`url(#${uid}-m${i})`}
              className={reduce ? undefined : "animate-dash-flow"}
            />
          ))}
          {links.map((l, i) => (
            <motion.g
              key={i}
              variants={dot}
              custom={i}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <circle cx={l.dot.x} cy={l.dot.y} r="17" fill="#fff" />
              <circle cx={l.dot.x} cy={l.dot.y} r="11" fill="var(--azia-orange)" />
              {!reduce && (
                <circle
                  cx={l.dot.x}
                  cy={l.dot.y}
                  r="11"
                  fill="none"
                  stroke="var(--azia-orange)"
                  strokeWidth="2"
                  className="origin-center animate-ping [animation-duration:3s] [transform-box:fill-box]"
                />
              )}
            </motion.g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}

/** Tablet and phone: the same steps as a vertical dashed timeline. */
function Stack() {
  const reduce = useReducedMotion();
  return (
    <ol className="relative ml-3 space-y-5 border-l-2 border-dashed border-white/40 pl-8 sm:pl-10">
      {modelSteps.map((s, i) => (
        <motion.li
          key={s.id}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="relative"
        >
          <span
            aria-hidden
            className="absolute top-1/2 -left-[2.65rem] size-5 -translate-y-1/2 rounded-full border-[5px] border-white bg-orange sm:-left-[3.15rem]"
          />
          <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_24px_50px_-28px_rgb(0_0_0/0.8)] sm:gap-5 sm:p-5">
            <Tile step={s} size="4.5rem" />
            <div>
              <p className="text-lg leading-tight">
                <span className="block font-semibold text-[#c4361d]">{s.label}</span>
                <span className="block text-[#14163a]">{s.sub}</span>
              </p>
              <p className="mt-2 hidden text-sm leading-relaxed text-[#4b4e6b] sm:block">{s.summary}</p>
            </div>
          </div>
          <span className="sr-only sm:hidden">
            Step {i + 1}: {s.summary}
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

export function ModelFlow() {
  return (
    <>
      <div className="hidden xl:block">
        <Flow />
      </div>
      <div className="xl:hidden">
        <Stack />
      </div>
    </>
  );
}
