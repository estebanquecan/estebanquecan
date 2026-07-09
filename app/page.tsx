import GridBackground from "@/components/GridBackground";
import CoordinateReadout from "@/components/CoordinateReadout";
import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import JournalSection from "@/components/JournalSection";
import LierSection from "@/components/LierSection";
import AboutSection from "@/components/AboutSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <GridBackground />
      <CoordinateReadout />

      <Masthead />

      <main>
        <Hero />
        <JournalSection />
        <LierSection />
        <AboutSection />
        <SiteFooter />
      </main>
    </>
  );
}
