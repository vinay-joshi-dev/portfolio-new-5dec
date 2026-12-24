import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { RESUME_DATA, SITE_CONFIG } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { ResumeViewer } from "@/components/ResumeViewer";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${SITE_CONFIG.name} — ${SITE_CONFIG.title} (${SITE_CONFIG.roleLine}).`,
};

export default function ResumePage() {
  const hasResumePdf = existsSync(join(process.cwd(), "public", "resume.pdf"));

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen py-12 sm:py-16">
        <ResumeViewer resume={RESUME_DATA} hasResumePdf={hasResumePdf} />
      </main>
    </>
  );
}
