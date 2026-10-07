import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { posts } from "@/data/posts";
import { BlogSlider } from "./blog-slider";

export function Blog() {
  return (
    <Section id="insights" className="overflow-hidden">
      <SectionBackdrop tone="amber" opacity={0.18} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_30%,transparent),transparent)]" />
      </div>
      <div className="container-page">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase">What&rsquo;s trending</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Latest Blogs &amp; Posts
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <BlogSlider posts={posts} />
        </Reveal>
      </div>
    </Section>
  );
}
