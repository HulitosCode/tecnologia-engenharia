import HomeHero from "@/components/home/HomeHero";
import Areas from "@/components/home/Areas";
import WhyUs from "@/components/home/WhyUs";
import Partners from "@/components/home/Partners";
import About from "@/components/home/About";
import Projects from "@/components/home/Projects";
import Cta from "@/components/home/Cta";

export default function Page() {
  return (
    <main>
      <HomeHero />
      <Areas />
      <WhyUs />
      <Partners />
      <About />
      <Projects />
      <Cta />
    </main>
  );
}
