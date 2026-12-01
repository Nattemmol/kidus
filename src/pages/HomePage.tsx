import { Hero } from '../components/hero/Hero';
import { CinematicTicker } from '../components/common/CinematicTicker';
import { CreativeIntro } from '../components/about/CreativeIntro';
import { DisciplineCards } from '../components/disciplines/DisciplineCards';
import { WorkSection } from '../components/work/WorkSection';
import { AboutSection } from '../components/about/AboutSection';
import { ContactSection } from '../components/contact/ContactSection';

export function HomePage() {
  return (
    <main className="w-full bg-[#080808] flex flex-col">
      {/* Act I: The Overture & Hero */}
      <Hero />

      {/* Cinematic Marquee Ticker */}
      <CinematicTicker />

      {/* Act II: The Vision & Principles */}
      <CreativeIntro />

      {/* Act III: The Three Specialized Disciplines */}
      <DisciplineCards />

      {/* Act IV: The Portfolio Archives & Screening Room */}
      <WorkSection />

      {/* Act V: The Creative Mind & Methodology */}
      <AboutSection />

      {/* Act VI: Direct Inquiries & Commissions */}
      <ContactSection />
    </main>
  );
}

export default HomePage;
