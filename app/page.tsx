import Navbar from "../app/components/Navbar";
import Hero from "../app/components/Hero";
import StatsSection from "../app/components/StatsSection";
import AboutSection from "../app/components/AboutSection";
import ServicesSection from "../app/components/ServicesSection";
import ProjectsSection from "../app/components/ProjectsSection";
import TestimonialsSection from "../app/components/TestimonialsSection";
import Footer from "../app/components/Footer";
import Marquee from "../app/components/Marquee";
import ShowcaseSection from "./components/ShowcaseSection";
import ExperienceSection from "./components/ExperienceSection";

export default function Home() {
  return (
    <main className="bg-[var(--color-background)] text-white">
      <Navbar />

      <Hero />
      <Marquee />
      <ShowcaseSection />
      <ExperienceSection />

      <StatsSection />

      <AboutSection />

      <ServicesSection />

      <ProjectsSection />

      <TestimonialsSection />

      <Footer />
    </main>
  );
}