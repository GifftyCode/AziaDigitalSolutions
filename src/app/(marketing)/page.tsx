import { Blog } from "@/components/sections/home/blog";
import { Faq } from "@/components/sections/home/faq";
import { Hero } from "@/components/sections/home/hero";
import { HowWeWork } from "@/components/sections/home/how-we-work";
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
      <HowWeWork />
      <Showcase />
      <Testimonials />
      <Faq />
      <Blog />
    </>
  );
}
