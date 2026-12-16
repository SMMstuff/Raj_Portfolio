import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PerformanceSnapshot } from './components/PerformanceSnapshot';
import { AboutSection } from './components/AboutSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsSection } from './components/SkillsSection';
import { PlatformsShowcase } from './components/PlatformsShowcase';
import { AiMarketingSection } from './components/AiMarketingSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-hidden">
      <BackgroundEffects />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <PerformanceSnapshot />
        <AboutSection />
        <ExperienceTimeline />
        <SkillsSection />
        <PlatformsShowcase />
        <AiMarketingSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
