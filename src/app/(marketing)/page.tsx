import { Hero } from "@/components/sections/home/hero";
import { Process } from "@/components/sections/home/process";
import { Services } from "@/components/sections/home/services";
import { TechBar } from "@/components/sections/home/tech-bar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechBar />
      <Services />
      <Process />
    </>
  );
}
