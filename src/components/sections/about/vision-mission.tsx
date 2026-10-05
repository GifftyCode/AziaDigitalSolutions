import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { WaveBackdrop } from "@/components/ui/wave-backdrop";

const grad = (
  <defs>
    <linearGradient id="vm-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f58a2e" />
      <stop offset="1" stopColor="#e8452a" />
    </linearGradient>
  </defs>
);

/** Vision: an eye looking out over the horizon, ringed by orbit lines. */
function VisionArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className="size-full" fill="none">
      {grad}
      {[88, 70, 52].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} stroke="url(#vm-g)" strokeOpacity="0.25" />
      ))}
      <path d="M20 100C48 56 152 56 180 100 152 144 48 144 20 100Z" stroke="url(#vm-g)" strokeWidth="3" />
      <circle cx="100" cy="100" r="26" stroke="url(#vm-g)" strokeWidth="3" />
      <circle cx="100" cy="100" r="11" fill="url(#vm-g)" />
      <circle cx="108" cy="92" r="3.5" fill="#fff" />
      <path
        d="M100 30V14M42 52 31 41M158 52l11-11"
        stroke="url(#vm-g)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Mission: a target with an arrow, showing a clear aim and steady progress. */
function MissionArt() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden className="size-full" fill="none">
      {grad}
      <circle cx="100" cy="106" r="76" stroke="url(#vm-g)" strokeOpacity="0.3" strokeWidth="3" />
      <circle cx="100" cy="106" r="52" stroke="url(#vm-g)" strokeOpacity="0.6" strokeWidth="3" />
      <circle cx="100" cy="106" r="28" stroke="url(#vm-g)" strokeWidth="3" />
      <circle cx="100" cy="106" r="9" fill="url(#vm-g)" />
      <path d="M100 106 168 38" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M150 28h22v22M172 28 160 40"
        stroke="url(#vm-g)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const cards = [
  {
    title: "Vision",
    text: "To be the digital partner that African businesses choose first, and that the world respects for the quality of what we build.",
    Art: VisionArt,
  },
  {
    title: "Mission",
    text: "To turn ambitious ideas into reliable digital products, with honest advice, clear communication and support that lasts well beyond launch.",
    Art: MissionArt,
  },
];

export function VisionMission() {
  return (
    <Section className="overflow-hidden">
      <WaveBackdrop variant="b" flip className="inset-y-0" />
      <div className="container-page">
        <RevealGroup className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {cards.map(({ title, text, Art }) => (
            <RevealItem key={title}>
              <article className="relative h-full min-h-[22rem] overflow-hidden bg-black/80 p-8 md:p-10">
                <h2 className="relative font-display text-xl font-bold tracking-wide uppercase">{title}</h2>
                <p className="relative mt-6 max-w-[15.5rem] text-base leading-[1.95] text-fg/70">{text}</p>
                <div className="pointer-events-none absolute top-1/2 -right-6 size-60 -translate-y-1/2 opacity-90 md:size-64">
                  <Art />
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
