import StarBackground from './components/StarBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HomeSection';
import SkillsSection from './components/SkillsSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function Home() {
  return (
    <>
      {/* Starfield background */}
      <StarBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer>
        <p>
          Designed &amp; Built by <span>Natnaree</span> · 2026
        </p>
      </footer>
    </>
  );
}
