import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import type { LegalDoc } from "@/data/legal";
import { Toc } from "./toc";

export function LegalArticle({ doc }: { doc: LegalDoc }) {
  return (
    <Section className="!pt-4">
      <div className="container-page grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <Toc sections={doc.sections} />
          </div>
        </aside>

        <article className="max-w-3xl">
          {doc.sections.map((s, i) => (
            <Reveal
              key={s.id}
              className="scroll-mt-28 border-t border-border py-10 first:border-t-0 first:pt-0"
            >
              <section id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2
                  id={`${s.id}-h`}
                  className="flex items-baseline gap-4 font-display text-2xl font-semibold tracking-tight"
                >
                  <span className="text-gradient-brand text-sm tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </h2>
                <div className="mt-5 space-y-4 leading-[1.85] text-fg/85">
                  {s.body.map((b, j) =>
                    typeof b === "string" ? (
                      <p key={j}>{b}</p>
                    ) : (
                      <ul key={j} className="space-y-3">
                        {b.list.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden
                              className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-orange"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </article>
      </div>
    </Section>
  );
}
