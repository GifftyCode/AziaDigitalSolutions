import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { testimonials } from "@/data/testimonials";
import { TestimonialCarousel } from "./testimonial-carousel";

export function Testimonials() {
  return (
    <Section id="testimonials" className="overflow-hidden">
      <SectionBackdrop tone="amber" flip opacity={0.2} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 -right-40 size-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_10%,transparent),transparent)]" />
        <div className="absolute -bottom-40 -left-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_40%,transparent),transparent)]" />
      </div>
      <div className="container-page">
        <TestimonialCarousel items={testimonials} />
      </div>
    </Section>
  );
}
