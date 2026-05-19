import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Work } from "@/components/Work";
import { Stack } from "@/components/Stack";
import { EducationAwards } from "@/components/EducationAwards";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Work />
      <Stack />
      <EducationAwards />
      <Contact />
      <Footer />
      <StickyContact />
    </main>
  );
}
