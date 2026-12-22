import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from './components/ToastProvider';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[#080808] text-white">
          {/* Subtle atmospheric cursor glow & film grain */}
          <CursorGlow />
          <div aria-hidden="true" className="noise-overlay" />

          <Navbar />

          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Achievements />
            <Contact />
          </main>

          <Footer />
        </div>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
