import Image from "next/image";
import { Award } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";

/** Closing call to action: a dark rounded bar with a cut-out portrait breaking its top edge. */
export function CtaBanner() {
  return (
    <Section className="pt-8 pb-24 md:pt-16 md:pb-32">
      <div className="container-page">
        <Reveal variant="scale">
          <div className="relative mt-20 md:mt-28">
            {/* Bar */}
            <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-[#171717] md:rounded-[2.5rem]">
              <div
                aria-hidden
                className="absolute -top-16 -left-10 size-28 rounded-full bg-gradient-to-br from-white/50 to-white/5 md:size-32"
              />
              <div
                aria-hidden
                className="absolute -right-8 -bottom-10 size-28 rounded-full bg-gradient-to-br from-white/25 to-white/0 md:size-36"
              />
              <div
                aria-hidden
                className="absolute top-0 right-0 size-72 rounded-full bg-orange/15 blur-[90px]"
              />

              <div className="relative grid items-center gap-8 px-6 pt-64 pb-12 md:grid-cols-[1fr_1.1fr] md:px-14 md:py-16 md:pt-16">
                <div className="hidden md:block" />
                <div className="text-center md:text-left">
                  <p className="font-display text-2xl leading-tight font-semibold tracking-tight uppercase sm:text-3xl">
                    <span className="block">Let&rsquo;s build the</span>
                    <span className="block text-gradient-brand text-3xl sm:text-4xl">next big thing!</span>
                  </p>
                  <p className="mt-3 text-sm text-fg">Tell us your idea and we will create it together.</p>
                  <Button
                    href="/contact#consultation"
                    size="md"
                    variant="outline"
                    className="mt-7 h-12 border-white bg-white px-8 text-black hover:border-orange hover:bg-white hover:text-orange"
                  >
                    Book a consultation
                  </Button>
                </div>
              </div>
            </div>

            {/* Portrait breaking the top edge */}
            <div className="pointer-events-none absolute right-1/2 bottom-[calc(100%-15rem)] w-56 translate-x-1/2 md:right-auto md:bottom-0 md:left-[24%] md:w-[19rem] md:translate-x-0 lg:w-[21rem]">
              <Image
                src="/placeholders/cta-person.png"
                alt="A professional ready to help you start your project"
                width={760}
                height={750}
                sizes="(min-width: 768px) 21rem, 14rem"
                className="h-auto w-full drop-shadow-[0_20px_40px_rgb(0_0_0/0.5)]"
              />
            </div>

            {/* Floating cards */}
            <div className="absolute -top-6 right-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] md:-top-9 md:right-4">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand text-white">
                <Award className="size-5" aria-hidden />
              </span>
              <span className="font-display text-sm leading-tight font-semibold text-[#1c2b2a] md:text-base">
                Best Design
                <br />
                Award
              </span>
            </div>
            <div className="absolute bottom-8 left-0 hidden max-w-[14rem] items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)] md:flex lg:-left-5">
              <span className="relative flex shrink-0">
                <span className="grid size-8 place-items-center rounded-full bg-orange text-[0.55rem] font-bold text-white">
                  UX
                </span>
                <span className="-ml-2 grid size-8 place-items-center rounded-full bg-[#2b2d63] text-[0.55rem] font-bold text-white">
                  UI
                </span>
              </span>
              <span className="leading-tight">
                <span className="block font-display text-base font-semibold text-[#14163a]">Ui/Ux</span>
                <span className="block text-[0.7rem] text-[#5a5d6e]">Design that people enjoy using.</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
