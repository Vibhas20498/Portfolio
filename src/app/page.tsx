import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { MakerManifestoBand } from "@/components/MakerManifestoBand";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { DesignPlaygroundSection } from "@/components/DesignPlaygroundSection";
import { ToolkitSection } from "@/components/ToolkitSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-transparent text-navy">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <MakerManifestoBand />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <DesignPlaygroundSection />
        <ToolkitSection />
      </main>
      <ContactSection />
    </div>
  );
}
