import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import {
  AchievementsGitHubFallback,
  AchievementsGitHubSection,
} from "@/components/sections/AchievementsGitHubSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { WhatIDoSection } from "@/components/sections/WhatIDoSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <Suspense fallback={<AchievementsGitHubFallback />}>
          <AchievementsGitHubSection />
        </Suspense>
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <WhatIDoSection />
      </main>
      <ContactSection />
    </>
  );
}
