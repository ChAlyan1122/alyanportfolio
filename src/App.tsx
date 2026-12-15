import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Lab } from './components/Lab';
import { Experience } from './components/Experience';
import { Certificates } from './components/Certificates';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
        >
          Skip to main content
        </a>

        <IntroLoader />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero theme={theme} />
          <About />
          <Expertise />
          <Skills />
          <Projects />
          <Lab />
          <Experience />
          <Certificates />
          <Faq />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
