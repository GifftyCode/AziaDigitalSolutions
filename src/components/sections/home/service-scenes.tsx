"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";

/**
 * Small animated illustrations, one per service group. Drawn in SVG with the brand gradients
 * (defined once in <SceneDefs />) so they stay crisp and cost no image requests.
 */

export function SceneDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <linearGradient id="g-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f58a2e" />
          <stop offset="1" stopColor="#e8452a" />
        </linearGradient>
        <linearGradient id="g-ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f58a2e" />
          <stop offset="0.5" stopColor="#aa5843" />
          <stop offset="1" stopColor="#463859" />
        </linearGradient>
        <linearGradient id="g-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f58a2e" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f58a2e" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const draw = (delay = 0, duration = 1.4) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration, delay, ease: easeOutExpo },
});

const pop = (delay = 0) => ({
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.6, delay, ease: easeOutExpo },
  style: { transformBox: "fill-box" as const, transformOrigin: "center" },
});

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 320" className="size-full" fill="none" aria-hidden>
      {children}
    </svg>
  );
}

function SoftwareScene() {
  const lines = [
    { x: 56, w: 120, c: "#a8b0ff" },
    { x: 76, w: 170, c: "#f58a2e" },
    { x: 76, w: 110, c: "#ffffff" },
    { x: 96, w: 190, c: "#e8452a" },
    { x: 76, w: 80, c: "#ffffff" },
    { x: 56, w: 60, c: "#a8b0ff" },
  ];
  return (
    <Frame>
      <rect
        x="28"
        y="40"
        width="344"
        height="240"
        rx="18"
        fill="rgb(255 255 255 / 0.03)"
        stroke="rgb(255 255 255 / 0.14)"
      />
      <path d="M28 72h344" stroke="rgb(255 255 255 / 0.1)" />
      {[48, 64, 80].map((x, i) => (
        <circle key={x} cx={x} cy="56" r="4" fill={["#ff5f57", "#febc2e", "#28c840"][i]} />
      ))}
      {lines.map((l, i) => (
        <motion.rect
          key={i}
          x={l.x}
          y={96 + i * 28}
          height="10"
          rx="5"
          fill={l.c}
          fillOpacity="0.85"
          initial={{ width: 0 }}
          animate={{ width: l.w }}
          transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease: easeOutExpo }}
        />
      ))}
      <motion.rect
        x="270"
        y="236"
        width="8"
        height="18"
        fill="#f58a2e"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
      <motion.text
        x="300"
        y="168"
        fontSize="64"
        fontWeight="700"
        fill="url(#g-brand)"
        fillOpacity="0.2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {"</>"}
      </motion.text>
    </Frame>
  );
}

function DesignScene() {
  return (
    <Frame>
      <motion.circle cx="150" cy="150" r="74" fill="#f58a2e" fillOpacity="0.55" {...pop(0.1)} />
      <motion.circle cx="215" cy="150" r="74" fill="#e8452a" fillOpacity="0.5" {...pop(0.25)} />
      <motion.circle cx="182" cy="205" r="74" fill="#a8b0ff" fillOpacity="0.4" {...pop(0.4)} />
      <motion.path
        d="M40 250 C 120 60, 260 300, 360 70"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...draw(0.6)}
      />
      {[
        [40, 250],
        [360, 70],
      ].map(([x, y]) => (
        <motion.rect key={x} x={x - 6} y={y - 6} width="12" height="12" fill="#fff" {...pop(1.2)} />
      ))}
      <motion.path
        d="M40 250 L 100 120 M360 70 L 300 200"
        stroke="rgb(255 255 255 / 0.4)"
        strokeDasharray="3 4"
        {...draw(1.1, 0.8)}
      />
      <motion.circle cx="100" cy="120" r="5" fill="#f58a2e" {...pop(1.4)} />
      <motion.circle cx="300" cy="200" r="5" fill="#f58a2e" {...pop(1.5)} />
    </Frame>
  );
}

function MarketingScene() {
  const bars = [60, 90, 78, 120, 108, 150, 184];
  return (
    <Frame>
      {[80, 140, 200, 260].map((y) => (
        <path key={y} d={`M30 ${y}H370`} stroke="rgb(255 255 255 / 0.07)" strokeDasharray="3 5" />
      ))}
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={46 + i * 46}
          width="26"
          rx="6"
          fill="url(#g-ribbon)"
          fillOpacity="0.8"
          initial={{ y: 280, height: 0 }}
          animate={{ y: 280 - h, height: h }}
          transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: easeOutExpo }}
        />
      ))}
      <motion.path
        d="M59 200 C 110 170, 130 200, 175 150 S 250 140, 290 100 S 340 60, 360 40"
        stroke="url(#g-brand)"
        strokeWidth="4"
        strokeLinecap="round"
        {...draw(0.7, 1.6)}
      />
      <motion.path
        d="M350 34 L 366 38 L 358 52"
        stroke="#e8452a"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(2, 0.5)}
      />
    </Frame>
  );
}

function InfrastructureScene() {
  return (
    <Frame>
      <motion.path
        d="M126 96 C 94 96, 88 56, 122 52 C 124 22, 168 12, 188 36 C 206 12, 254 22, 256 56 C 288 54, 300 96, 266 96 Z"
        stroke="url(#g-brand)"
        strokeWidth="3"
        strokeLinejoin="round"
        {...draw(0.1, 1.2)}
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <motion.rect
            x="100"
            y={140 + i * 50}
            width="200"
            height="38"
            rx="10"
            fill="rgb(255 255 255 / 0.04)"
            stroke="rgb(255 255 255 / 0.18)"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.15, ease: easeOutExpo }}
          />
          {[0, 1, 2].map((j) => (
            <motion.circle
              key={j}
              cx={122 + j * 16}
              cy={159 + i * 50}
              r="3.5"
              fill={j === 0 ? "#4ade80" : "#f58a2e"}
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.6 + j * 0.4, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
          <rect x="220" y={154 + i * 50} width="60" height="10" rx="5" fill="rgb(255 255 255 / 0.12)" />
        </g>
      ))}
      <motion.path d="M200 96V136" stroke="#f58a2e" strokeDasharray="4 5" {...draw(0.9, 0.6)} />
    </Frame>
  );
}

function ConsultingScene() {
  const nodes = [
    [50, 250],
    [140, 150],
    [250, 210],
    [340, 80],
  ];
  return (
    <Frame>
      <motion.path
        d="M50 250 C 70 170, 110 130, 140 150 S 210 250, 250 210 S 320 110, 340 80"
        stroke="url(#g-brand)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 9"
        {...draw(0.2, 1.8)}
      />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="18" fill="rgb(245 138 46 / 0.12)" {...pop(0.5 + i * 0.35)} />
          <motion.circle
            cx={x}
            cy={y}
            r="8"
            fill={i === 3 ? "#e8452a" : "#f58a2e"}
            {...pop(0.6 + i * 0.35)}
          />
        </g>
      ))}
      <motion.path
        d="M340 80V40L368 52L340 64"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinejoin="round"
        {...draw(2, 0.6)}
      />
    </Frame>
  );
}

function EducationScene() {
  const steps = [50, 80, 112, 148, 190];
  return (
    <Frame>
      {steps.map((h, i) => (
        <motion.rect
          key={i}
          x={46 + i * 62}
          width="52"
          rx="8"
          fill="url(#g-ribbon)"
          fillOpacity={0.4 + i * 0.15}
          initial={{ y: 280, height: 0 }}
          animate={{ y: 280 - h, height: h }}
          transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: easeOutExpo }}
        />
      ))}
      <motion.path
        d="M72 230 L 134 200 L 196 168 L 258 132 L 320 90"
        stroke="rgb(255 255 255 / 0.5)"
        strokeDasharray="3 5"
        {...draw(0.8, 1)}
      />
      <motion.circle cx="320" cy="62" r="26" fill="url(#g-fade)" {...pop(1.3)} />
      <motion.path
        d="M320 44l5.5 11 12 1.8-8.7 8.5 2 12-10.8-5.7-10.8 5.7 2-12-8.7-8.5 12-1.8L320 44Z"
        fill="url(#g-brand)"
        {...pop(1.4)}
      />
    </Frame>
  );
}

export const scenes: Record<string, () => React.ReactElement> = {
  "software-product-engineering": SoftwareScene,
  "design-creative": DesignScene,
  "digital-marketing-growth": MarketingScene,
  "infrastructure-hosting": InfrastructureScene,
  "consulting-enterprise": ConsultingScene,
  education: EducationScene,
};
