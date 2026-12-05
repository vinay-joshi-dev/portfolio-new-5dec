"use client";

import { ExhibitionChrome } from "@/components/chrome/ExhibitionChrome";
import { ExhibitionCursor } from "@/components/chrome/ExhibitionCursor";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AboutSection } from "@/components/sections/AboutSection";
import { BeyondInterfaceSection } from "@/components/sections/BeyondInterfaceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExpertiseMatrixSection } from "@/components/sections/ExpertiseMatrixSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { WorksExhibitionSection } from "@/components/sections/WorksExhibitionSection";

/**
 * Root exhibition experience orchestrating smooth scrolling, contextual cursor,
 * Swiss catalog chrome, and all 7 curated digital art installations.
 */
export function ExhibitionExperience() {
  return (
    <SmoothScrollProvider>
      <ExhibitionCursor />
      <ExhibitionChrome />

      <main id="exhibition-main">
        <HeroSection />
        <AboutSection />
        <WorksExhibitionSection />
        <BeyondInterfaceSection />
        <ExpertiseMatrixSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
