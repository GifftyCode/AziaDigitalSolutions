"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowDownLeft, BarChart3, Check, CreditCard, Home, Layers, Settings, Users } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";

const DESIGN_W = 560;
const DESIGN_H = 540;

const line = "M0 92 C 28 84, 44 96, 70 74 S 112 62, 138 66 S 186 38, 214 44 S 262 20, 300 12";

/**
 * Hero artwork: a product scene showing what Azia builds (an analytics dashboard, a mobile payment app
 * and a live deploy notice). Built in HTML/SVG so it stays sharp, tiny and fully themeable.
 * The scene is authored at a fixed size and scaled to fit, with pointer-driven 3D tilt on desktop.
 */
export function HeroVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      role="img"
      aria-label="Illustration of an analytics dashboard and a mobile payment app, the kind of products Azia builds"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto h-[calc(540px*var(--s))] w-[calc(560px*var(--s))] [--s:0.5] min-[400px]:[--s:0.62] sm:[--s:0.86] lg:[--s:0.68] xl:[--s:0.86] 2xl:[--s:1]"
    >
      <div
        aria-hidden
        style={{ width: DESIGN_W, height: DESIGN_H }}
        className="absolute top-0 left-0 origin-top-left scale-(--s)"
      >
        {/* Glow + orbit rings */}
        <div className="absolute inset-[12%] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_40%,transparent),color-mix(in_srgb,var(--azia-navy)_35%,transparent)_70%,transparent)]" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <g className="origin-center animate-orbit">
            <circle
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="url(#ring)"
              strokeWidth="0.16"
              strokeDasharray="0.6 1.6"
            />
            <circle cx="50" cy="1" r="1" fill="#f58a2e" />
          </g>
          <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
            <circle cx="50" cy="50" r="41" fill="none" stroke="url(#ring)" strokeWidth="0.2" />
            <circle cx="9" cy="50" r="0.85" fill="#a8b0ff" />
          </g>
          <defs>
            <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f58a2e" stopOpacity="0.9" />
              <stop offset="1" stopColor="#463859" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="absolute inset-0 [perspective:1400px]"
        >
          <Dashboard />
          <Phone sx={sx} sy={sy} />
          <DeployToast />
          <GrowthCard />
        </motion.div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.3 }}
      className="absolute top-[7%] right-0 h-[63%] w-[84%] overflow-hidden rounded-2xl border border-white/12 bg-[#0c0e1d]/90 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.04)] backdrop-blur-xl"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-4 rounded-md bg-white/6 px-3 py-1 text-[0.6rem] text-white/65">
          app.yourbusiness.com
        </span>
      </div>

      <div className="flex h-full">
        {/* Sidebar */}
        <div className="flex w-12 shrink-0 flex-col items-center gap-4 border-r border-white/8 py-4 text-white/35">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-brand text-white">
            <Layers className="size-3.5" />
          </span>
          <Home className="size-4" />
          <BarChart3 className="size-4 text-orange" />
          <Users className="size-4" />
          <CreditCard className="size-4" />
          <Settings className="mt-auto mb-12 size-4" />
        </div>

        {/* Main */}
        <div className="flex-1 p-4 pr-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[0.55rem] tracking-[0.18em] text-white/60 uppercase">Overview</p>
              <p className="font-display text-sm font-semibold text-white">Business performance</p>
            </div>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.55rem] text-white/60">
              Last 30 days
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {[
              { k: "Revenue", v: "₦48.2M", d: "+18%" },
              { k: "Orders", v: "3,482", d: "+12%" },
              { k: "Conversion", v: "4.8%", d: "+0.9%" },
            ].map((s) => (
              <div key={s.k} className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
                <p className="text-[0.55rem] text-white/65">{s.k}</p>
                <p className="mt-1 font-display text-[0.95rem] leading-none font-semibold text-white">
                  {s.v}
                </p>
                <p className="mt-1.5 text-[0.55rem] font-medium text-[#4ade80]">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-white/8 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between text-[0.55rem] text-white/65">
              <span>Revenue growth</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-orange" /> This month
              </span>
            </div>
            <svg viewBox="0 0 300 104" className="mt-2 h-[5.6rem] w-full">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f58a2e" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#f58a2e" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#a8b0ff" />
                  <stop offset="0.5" stopColor="#f58a2e" />
                  <stop offset="1" stopColor="#e8452a" />
                </linearGradient>
              </defs>
              {[26, 52, 78].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="300"
                  y1={y}
                  y2={y}
                  stroke="rgb(255 255 255 / 0.06)"
                  strokeDasharray="2 4"
                />
              ))}
              <motion.path
                d={`${line} L300 104 L0 104 Z`}
                fill="url(#area)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 1.5 }}
              />
              <motion.path
                d={line}
                fill="none"
                stroke="url(#stroke)"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: easeOutExpo, delay: 0.9 }}
              />
              <motion.circle
                cx="300"
                cy="12"
                r="3.6"
                fill="#fff"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.6 }}
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Phone({ sx, sy }: { sx: MotionValue<number>; sy: MotionValue<number> }) {
  const x = useTransform(sx, (v) => v * 26);
  const y = useTransform(sy, (v) => v * 20);
  return (
    <motion.div
      style={{ x, y, translateZ: 70 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: easeOutExpo, delay: 0.7 }}
      className="absolute bottom-0 left-0 w-[29%]"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="aspect-[9/18.5] rounded-[2.1rem] border-[5px] border-[#1b1d33] bg-[#07080f] p-3 shadow-[0_40px_80px_-18px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.1)]"
      >
        <div className="mx-auto h-1.5 w-14 rounded-full bg-[#1b1d33]" />
        <p className="mt-4 text-[0.55rem] text-white/65">Good morning,</p>
        <p className="font-display text-sm font-semibold text-white">Amara</p>

        <div className="mt-3 rounded-2xl bg-gradient-brand p-3.5 shadow-[0_14px_30px_-10px_var(--azia-ember)]">
          <p className="text-[0.55rem] text-white/80">Available balance</p>
          <p className="mt-1 font-display text-lg leading-none font-semibold text-white">₦1,250,000</p>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-white/22 px-2.5 py-1 text-[0.5rem] font-medium text-white">
              Send
            </span>
            <span className="rounded-full bg-white/22 px-2.5 py-1 text-[0.5rem] font-medium text-white">
              Receive
            </span>
          </div>
        </div>

        <p className="mt-3.5 text-[0.55rem] font-semibold tracking-wide text-white/65 uppercase">Recent</p>
        {[
          { n: "Order 4821", a: "+₦85,000", up: true },
          { n: "Hosting plan", a: "-₦12,500", up: false },
          { n: "Order 4820", a: "+₦140,000", up: true },
        ].map((t) => (
          <div key={t.n} className="mt-2 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-white/8">
              <ArrowDownLeft className={`size-3 ${t.up ? "text-[#4ade80]" : "rotate-180 text-orange"}`} />
            </span>
            <span className="flex-1 text-[0.58rem] whitespace-nowrap text-white/80">{t.n}</span>
            <span className="text-[0.58rem] font-semibold whitespace-nowrap text-white">{t.a}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function DeployToast() {
  return (
    <motion.div
      style={{ translateZ: 110 }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay: 1.5 }}
      className="absolute top-[1%] left-[14%]"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="flex items-center gap-3 rounded-2xl border border-white/12 bg-[#101226]/90 py-2.5 pr-5 pl-2.5 shadow-2xl backdrop-blur-xl"
      >
        <span className="grid size-8 place-items-center rounded-xl bg-[#4ade80]/15 text-[#4ade80]">
          <Check className="size-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.7rem] font-semibold text-white">Deployment successful</span>
          <span className="block text-[0.58rem] text-white/65">Live in 42 seconds</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

function GrowthCard() {
  return (
    <motion.div
      style={{ translateZ: 90 }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay: 1.7 }}
      className="absolute right-[2%] bottom-[7%] w-[34%]"
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="rounded-2xl border border-white/12 bg-[#101226]/90 p-3.5 shadow-2xl backdrop-blur-xl"
      >
        <p className="text-[0.58rem] text-white/65">Organic traffic</p>
        <div className="mt-1 flex items-end justify-between">
          <p className="font-display text-xl leading-none font-semibold text-white">+126%</p>
          <div className="flex h-8 items-end gap-1">
            {[28, 40, 34, 56, 48, 72, 90].map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.7, ease: easeOutExpo, delay: 2.1 + i * 0.06 }}
                className="w-1.5 rounded-sm bg-gradient-to-t from-ember to-orange"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
