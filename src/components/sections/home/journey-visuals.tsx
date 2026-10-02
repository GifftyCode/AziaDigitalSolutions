import { BarChart3, Bell, Check, Cloud, DatabaseBackup, Rocket, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 3D-style device renders for the journey section, built in HTML/CSS so they stay sharp and light.
 * To use a downloaded render instead, set `image` on the matching step in `src/data/journey.ts`.
 */

const silver = "border-[#d9d9de]";

function Laptop({
  children,
  className,
  rotate = "rotateY(-16deg) rotateX(5deg)",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
}) {
  return (
    <div className={cn("relative", className)} style={{ perspective: 1400 }}>
      <div style={{ transform: rotate, transformStyle: "preserve-3d" }} className="relative">
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-[0.9rem] border-[5px] bg-[#0b0c14] shadow-[0_34px_60px_-22px_rgb(0_0_0/0.9)]",
            silver,
          )}
        >
          {children}
        </div>
        <div className="relative -mt-px -ml-[4%] h-3.5 w-[108%] rounded-b-[1.2rem] bg-gradient-to-b from-[#ececf0] to-[#a3a3ad] shadow-[0_24px_30px_-12px_rgb(0_0_0/0.75)]">
          <span className="absolute top-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-b bg-[#8b8b95]" />
        </div>
      </div>
    </div>
  );
}

function Cube({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute animate-float rounded-xl bg-gradient-to-br shadow-[0_14px_30px_-8px_rgb(0_0_0/0.7)]",
        className,
      )}
    />
  );
}

/** 1. Discovery and analysis: tilted phone with a discovery checklist */
export function PhoneVisual() {
  const items = [
    { t: "Business goals", done: true },
    { t: "Target audience", done: true },
    { t: "Market and rivals", done: true },
    { t: "Scope and budget", done: false },
  ];
  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-[28rem]">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_20%,transparent),transparent)]"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: 1200 }}
      >
        <div
          className="w-[11.5rem] animate-float"
          style={{ transform: "rotateZ(8deg) rotateY(-14deg) rotateX(4deg)", transformStyle: "preserve-3d" }}
        >
          <div
            className={cn(
              "aspect-[9/19] rounded-[2.1rem] border-[6px] bg-gradient-to-br from-[#e7e4ff] via-[#f6f4ff] to-[#ffe8d6] p-3.5 shadow-[0_40px_70px_-20px_rgb(0_0_0/0.9),0_0_60px_-10px_rgb(245_138_46/0.35)]",
              silver,
            )}
          >
            <div className="mx-auto h-1.5 w-12 rounded-full bg-[#1b1d33]/80" />
            <p className="mt-4 text-[0.55rem] text-[#4a4d68]">Project discovery</p>
            <p className="font-display text-sm font-bold text-[#14163a]">Your idea, analysed</p>

            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-white/80 p-2.5 shadow-sm">
              <svg viewBox="0 0 36 36" className="size-11 -rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#e7e4ff" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#f58a2e"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="75 100"
                />
              </svg>
              <span className="leading-tight">
                <span className="block font-display text-sm font-bold text-[#14163a]">75%</span>
                <span className="block text-[0.5rem] text-[#4a4d68]">Analysis complete</span>
              </span>
            </div>

            <ul className="mt-3 space-y-2">
              {items.map((it) => (
                <li key={it.t} className="flex items-center gap-2 rounded-xl bg-white/70 px-2.5 py-2">
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full",
                      it.done ? "bg-gradient-brand text-white" : "border border-[#2b2d63]/25",
                    )}
                  >
                    {it.done && <Check className="size-2.5" strokeWidth={3} />}
                  </span>
                  <span className="text-[0.58rem] font-medium text-[#14163a]">{it.t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-full bg-[#2b2d63] py-2 text-center text-[0.58rem] font-semibold text-white">
              View report
            </div>
          </div>
        </div>
      </div>
      <Cube className="top-[10%] right-[14%] size-8 rotate-12 from-orange to-ember" />
      <Cube className="bottom-[12%] left-[12%] size-6 -rotate-12 rounded-full from-[#a8b0ff] to-[#463859] [animation-delay:1.4s]" />
    </div>
  );
}

/** 2. Design and prototype: two silver laptops showing an interface in progress */
export function LaptopsVisual() {
  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-[28rem]">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_60%,transparent),transparent)]"
      />
      {/* Back laptop */}
      <Laptop className="absolute top-[8%] right-0 w-[62%]" rotate="rotateY(-22deg) rotateX(4deg)">
        <div className="size-full bg-gradient-to-br from-[#2b2d63] to-[#14163a] p-3">
          <div className="h-1.5 w-10 rounded bg-white/40" />
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-square rounded-md bg-white/10" />
            ))}
          </div>
          <div className="mt-2 h-8 rounded-md bg-gradient-brand opacity-80" />
        </div>
      </Laptop>

      {/* Front laptop */}
      <Laptop className="absolute bottom-[8%] left-0 w-[74%]" rotate="rotateY(14deg) rotateX(5deg)">
        <div className="size-full bg-[#f6f5fb] p-3">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-8 rounded bg-[#2b2d63]" />
            <span className="flex gap-1">
              <span className="h-1 w-5 rounded bg-[#2b2d63]/30" />
              <span className="h-1 w-5 rounded bg-[#2b2d63]/30" />
              <span className="h-1 w-5 rounded bg-[#2b2d63]/30" />
            </span>
          </div>
          <div className="mt-3 grid grid-cols-[1.1fr_1fr] gap-2">
            <div>
              <p className="font-display text-[0.8rem] leading-tight font-bold text-[#14163a]">
                Start building
                <br />
                your brand
              </p>
              <div className="mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-[#2b2d63]/20" />
                <div className="h-1 w-4/5 rounded bg-[#2b2d63]/20" />
              </div>
              <div className="mt-2.5 h-4 w-14 rounded-full bg-gradient-brand" />
            </div>
            <div className="relative rounded-xl bg-gradient-to-br from-[#e7e4ff] to-[#ffe0c8]">
              <span className="absolute top-2 left-2 size-5 rounded-full bg-gradient-brand" />
              <span className="absolute right-2 bottom-2 size-6 rounded-lg bg-[#2b2d63]" />
              <span className="absolute top-1/2 left-1/2 h-px w-10 -translate-x-1/2 -rotate-12 bg-[#2b2d63]/40" />
            </div>
          </div>
          <div className="mt-3 flex gap-1.5">
            {["#f58a2e", "#e8452a", "#2b2d63", "#a8b0ff"].map((c) => (
              <span key={c} className="size-3 rounded-full" style={{ background: c }} />
            ))}
          </div>
        </div>
      </Laptop>

      <Cube className="top-[6%] left-[18%] size-7 rotate-45 from-[#a8b0ff] to-[#463859]" />
      <Cube className="right-[8%] bottom-[16%] size-9 -rotate-12 rounded-full from-orange to-ember [animation-delay:1.8s]" />
    </div>
  );
}

/** 3. Development and support: a live support session with status panels */
export function SupportVisual() {
  const rows = [
    { Icon: Cloud, t: "Hosting", s: "Online", c: "#4ade80" },
    { Icon: ShieldCheck, t: "Security patches", s: "Applied", c: "#f58a2e" },
    { Icon: DatabaseBackup, t: "Daily backups", s: "Complete", c: "#a8b0ff" },
  ];
  return (
    <div className="relative mx-auto h-[24rem] w-full max-w-[30rem]">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_15%,transparent),transparent)]"
      />
      <div className="absolute top-[12%] left-0 w-[86%] animate-float overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#2a2c5f] to-[#14163a] shadow-[0_40px_70px_-24px_rgb(0_0_0/0.9)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-[#c93a22] px-2.5 py-0.5 text-[0.5rem] font-semibold text-white">
            <span className="size-1.5 animate-pulse rounded-full bg-white" /> Live support
          </span>
        </div>
        <div className="relative aspect-[16/9]">
          {/* Abstract presenter */}
          <div className="absolute bottom-0 left-1/2 h-[74%] w-[40%] -translate-x-1/2 rounded-t-[3rem] bg-gradient-to-b from-[#f58a2e] to-[#aa5843]" />
          <div className="absolute top-[13%] left-1/2 aspect-square w-[17%] -translate-x-1/2 rounded-full bg-[#f2c9a7]" />
          <div className="absolute top-[10%] left-1/2 aspect-[5/3] w-[20%] -translate-x-1/2 rounded-t-full border-[4px] border-b-0 border-[#0d0f1c]" />
          <span className="absolute top-[33%] left-[40.5%] aspect-square w-[3.5%] rounded-full bg-[#0d0f1c]" />
          {/* Second participant */}
          <div className="absolute bottom-[8%] left-[4%] aspect-[4/3] w-[26%] overflow-hidden rounded-xl border border-white/20 bg-[#463859]">
            <div className="absolute bottom-0 left-1/2 h-[52%] w-[62%] -translate-x-1/2 rounded-t-3xl bg-[#a8b0ff]" />
            <div className="absolute top-[16%] left-1/2 aspect-square w-[26%] -translate-x-1/2 rounded-full bg-[#f2c9a7]" />
          </div>
          {/* Mini chart card */}
          <div className="absolute top-[8%] left-[4%] flex w-[26%] items-end gap-0.5 rounded-lg bg-white p-1.5">
            {[40, 65, 50, 85, 70, 95].map((h, i) => (
              <span
                key={i}
                className="w-full rounded-sm bg-gradient-to-t from-ember to-orange"
                style={{ height: `${h * 0.28}px` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Status list */}
      <div className="absolute right-0 bottom-[6%] w-[52%] animate-float rounded-xl bg-white p-2.5 shadow-[0_30px_50px_-18px_rgb(0_0_0/0.9)] [animation-delay:1.2s]">
        {rows.map(({ Icon, t, s, c }) => (
          <div key={t} className="flex items-center gap-2 py-1.5">
            <span
              className="grid size-6 place-items-center rounded-md"
              style={{ background: `${c}26`, color: c }}
            >
              <Icon className="size-3.5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.58rem] font-semibold text-[#14163a]">{t}</span>
              <span className="block text-[0.5rem] text-[#4a4d68]">{s}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 4. Growth and results: a laptop with a launch dashboard and a delivery card */
export function ResultsVisual() {
  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-[28rem]">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-ember)_20%,transparent),transparent)]"
      />
      <Laptop className="absolute top-[10%] left-0 w-[88%]" rotate="rotateY(12deg) rotateX(5deg)">
        <div className="size-full bg-gradient-to-br from-[#14163a] to-[#07080f] p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[0.6rem] font-semibold text-white">
              <Rocket className="size-3 text-orange" /> Launch day
            </span>
            <span className="rounded-full bg-[#4ade80]/20 px-2 py-0.5 text-[0.5rem] font-semibold text-[#4ade80]">
              Live
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[
              ["Visitors", "12.4k"],
              ["Sign-ups", "1,284"],
              ["Revenue", "₦6.1M"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-white/[0.07] p-1.5">
                <p className="text-[0.45rem] text-white/50">{k}</p>
                <p className="font-display text-[0.7rem] font-bold text-white">{v}</p>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 200 60" className="mt-2 w-full">
            <defs>
              <linearGradient id="jr-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f58a2e" stopOpacity="0.4" />
                <stop offset="1" stopColor="#f58a2e" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 50 C30 46 40 52 65 38 S105 34 130 24 S175 10 200 4 L200 60 L0 60Z"
              fill="url(#jr-fill)"
            />
            <path
              d="M0 50 C30 46 40 52 65 38 S105 34 130 24 S175 10 200 4"
              fill="none"
              stroke="#f58a2e"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </Laptop>

      <div className="absolute right-0 bottom-[10%] flex animate-float items-center gap-2.5 rounded-xl bg-white py-2.5 pr-4 pl-2.5 shadow-[0_30px_50px_-18px_rgb(0_0_0/0.9)] [animation-delay:0.8s]">
        <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand text-white">
          <BarChart3 className="size-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.62rem] font-semibold text-[#14163a]">Results are in</span>
          <span className="block text-[0.5rem] text-[#4a4d68]">Growth up 38% this month</span>
        </span>
      </div>
      <span className="absolute top-[6%] right-[10%] grid size-9 animate-float place-items-center rounded-full bg-gradient-brand text-white shadow-[0_14px_30px_-8px_var(--azia-ember)] [animation-delay:2s]">
        <Bell className="size-4" />
      </span>
    </div>
  );
}
