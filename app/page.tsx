import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Preloader } from "@/components/Preloader";
import {
  ContactFooter,
  Experience,
  Impact,
  Marquee,
  Story,
  Ventures,
  Verse,
  Voices,
} from "@/components/Sections";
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
        <Verse />
        <Story />
        <Ventures />
        <Impact />
        <Experience />
        <Voices />
        <ContactFooter />
      </main>
    </>
  );
}
