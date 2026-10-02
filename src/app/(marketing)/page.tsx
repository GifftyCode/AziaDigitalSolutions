import { Blog } from "@/components/sections/home/blog";
import { CtaBanner } from "@/components/sections/home/cta-banner";
import { Faq } from "@/components/sections/home/faq";
import { Hero } from "@/components/sections/home/hero";
import { Journey } from "@/components/sections/home/journey";
import { Showcase } from "@/components/sections/home/showcase";
import { Services } from "@/components/sections/home/services";
import { Testimonials } from "@/components/sections/home/testimonials";
import { TechBar } from "@/components/sections/home/tech-bar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechBar />
      <Services />
      <Journey />
      <Showcase />
      <Testimonials />
      <Faq />
      <Blog />
      <CtaBanner />
    </>
  );
}
