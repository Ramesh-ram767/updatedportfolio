import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { IntroSplash } from './components/ui/IntroSplash';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Certifications } from './components/sections/Certifications';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <IntroSplash />
        <div id="top" className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <ScrollProgress />
          <Navbar />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Certifications />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
