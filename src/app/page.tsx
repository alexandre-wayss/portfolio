import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { JourneySection } from "@/components/JourneySection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <CommandPalette />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <StackSection />
        <JourneySection />
      </main>
      <ContactSection />
    </div>
  );
}
