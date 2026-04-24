import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AboutSection from "@/components/sections/AboutSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ExpertiseSection />
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsSection />
      </Suspense>
      <AboutSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function ProjectsSkeleton() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-6 h-8 w-24 animate-pulse rounded bg-white/10" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
