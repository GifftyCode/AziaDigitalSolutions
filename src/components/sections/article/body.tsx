import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { ArticleToc } from "./toc";
import { Share } from "./share";
import type { Article, Author } from "@/data/articles";

export function ArticleBody({
  article,
  author,
  title,
  url,
}: {
  article: Article;
  author: Author;
  title: string;
  url: string;
}) {
  return (
    <Section className="!pt-6">
      <div className="container-page grid max-w-5xl gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <ArticleToc sections={article.sections.map((s) => ({ id: s.id, title: s.heading }))} />
          </div>
        </aside>
        <article className="max-w-2xl">
          {article.sections.map((s) => (
            <Reveal key={s.id} className="mb-12">
              <section id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
                <h2
                  id={`${s.id}-h`}
                  className="font-display text-2xl font-semibold tracking-tight md:text-3xl"
                >
                  {s.heading}
                </h2>
                <div className="mt-5 space-y-5 text-[1.05rem] leading-[1.9] text-fg/85">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.list && (
                    <ul className="space-y-3">
                      {s.list.map((li) => (
                        <li key={li} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-[0.75em] size-1.5 shrink-0 rounded-full bg-orange"
                          />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
          <div className="mt-4 border-t border-border pt-8">
            <Share title={title} url={url} />
          </div>
          <div className="mt-10 flex items-start gap-5 rounded-3xl border border-border-strong bg-bg-elevated/70 p-6">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-full border border-border-strong">
              <Image src={author.image} alt={author.name} fill sizes="4rem" className="object-cover" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] text-orange uppercase">Written by</p>
              <p className="mt-1 font-display text-lg font-semibold">{author.name}</p>
              <p className="text-sm text-fg-muted">{author.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{author.bio}</p>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
