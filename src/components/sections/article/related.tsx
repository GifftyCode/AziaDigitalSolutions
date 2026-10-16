import { PostCard } from "@/components/blog/post-card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { posts, type Post } from "@/data/posts";

export function Related({ current }: { current: Post }) {
  const same = posts.filter((p) => p.slug !== current.slug && p.category === current.category);
  const rest = posts.filter((p) => p.slug !== current.slug && p.category !== current.category);
  const list = [...same, ...rest].slice(0, 3);
  return (
    <Section className="overflow-hidden !pt-8">
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Keep <span className="text-gradient-brand">reading</span>
          </h2>
        </Reveal>
        <RevealGroup className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <RevealItem key={p.slug}>
              <Tilt max={4} className="rounded-3xl p-1">
                <PostCard post={p} />
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-[#141414] px-8 py-14 text-center">
            <div
              aria-hidden
              className="absolute -top-20 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_25%,transparent),transparent)]"
            />
            <h2 className="relative font-display text-3xl font-bold tracking-tight">
              Have a project in mind?
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-fg-muted">
              We are happy to talk it through, with no obligation.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/quote" size="lg" arrow>
                Request a quote
              </Button>
              <Button href="/insights" size="lg" variant="outline">
                More articles
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
