import { Section } from "@/components/ui/container";
import { testimonials } from "@/data/testimonials";
import { TestimonialCarousel } from "./testimonial-carousel";

export function Testimonials() {
  return (
    <Section id="testimonials" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 -right-40 size-[34rem] -translate-y-1/2 rounded-full bg-orange/10 blur-[150px]" />
        <div className="absolute -bottom-40 -left-40 size-[30rem] rounded-full bg-navy/40 blur-[150px]" />
      </div>
      <div className="container-page">
        <TestimonialCarousel items={testimonials} />
      </div>
    </Section>
  );
}
