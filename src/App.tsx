import { About, Facilities } from "@/sections/Facilities";
import { Contact, Location } from "@/sections/Contact";
import { Faq } from "@/sections/Faq";
import { Food, Snacks } from "@/sections/Food";
import { Footer } from "@/sections/Footer";
import { Gallery } from "@/sections/Gallery";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { Rooms } from "@/sections/Rooms";

/**
 * One page, composed of sections, each of which reads its content from
 * `@/content`. Adding a section means adding a component here — nothing else
 * in the app needs to know about it.
 */
export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-moss-900 focus:px-5 focus:py-3 focus:text-paper-100"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Rooms />
        <Food />
        <Snacks />
        <Facilities />
        <About />
        <Gallery />
        <Location />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
