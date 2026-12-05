import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Preloader } from "@/components/Preloader";
import { ContactFooter, Impact, Marquee, Story, Ventures, Voices } from "@/components/Sections";
import { SiteNav } from "@/components/SiteNav";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <JsonLd />
      <SmoothScroll />
      <Preloader />
      <SiteNav />
      <main className="relative w-full overflow-x-hidden">
        <Hero />
        <Marquee />
        <Story />
        <Ventures />
        <Impact />
        <Voices />
        <ContactFooter />
      </main>
    </>
  );
}
