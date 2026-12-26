import { useState, useEffect, lazy, Suspense } from 'react';
import { Bot, Sparkles } from 'lucide-react';

/* Hooks */
import { useTheme } from './hooks/useTheme';
import { useScrollPosition } from './hooks/useScrollPosition';

/* Eager above-the-fold chrome & hero */
import Navbar from './components/common/Navbar/Navbar';
import PageTransition from './components/common/PageTransition/PageTransition';
import ParticleBackground from './components/common/ParticleBackground/ParticleBackground';
import ScrollProgress from './components/common/ScrollProgress/ScrollProgress';
import BackToTop from './components/common/BackToTop/BackToTop';
import Footer from './components/common/Footer/Footer';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import Hero from './components/sections/Hero/Hero';

/* Code-split below-the-fold sections & AI assistant for fast FCP/LCP */
const About = lazy(() => import('./components/sections/About/About'));
const Statistics = lazy(() => import('./components/sections/Statistics/Statistics'));
const WhatIBuild = lazy(() => import('./components/sections/WhatIBuild/WhatIBuild'));
const Skills = lazy(() => import('./components/sections/Skills/Skills'));
const Projects = lazy(() => import('./components/sections/Projects/Projects'));
const Experience = lazy(() => import('./components/sections/Experience/Experience'));
const Certifications = lazy(() => import('./components/sections/Certifications/Certifications'));
const Education = lazy(() => import('./components/sections/Education/Education'));
const Resume = lazy(() => import('./components/sections/Resume/Resume'));
const Contact = lazy(() => import('./components/sections/Contact/Contact'));
const AIAssistant = lazy(() => import('./components/common/AIAssistant/AIAssistant'));

import styles from './App.module.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeSection } = useScrollPosition();
  const [aiState, setAiState] = useState({ mount: false, openOnMount: false });

  useEffect(() => {
    if (aiState.mount) return;
    const enableAI = () => {
      if (window.scrollY > 180) {
        setAiState((prev) => (prev.mount ? prev : { ...prev, mount: true }));
      }
    };
    window.addEventListener('scroll', enableAI, { passive: true });
    return () => window.removeEventListener('scroll', enableAI);
  }, [aiState.mount]);

  /* Handle direct URL hash landing (e.g. #projects, #about) and hashchange */
  useEffect(() => {
    const scrollToHash = () => {
      if (window.location.hash) {
        const clean = window.location.hash.replace('#', '').toLowerCase();
        const targetId = clean === 'home' ? 'hero' : clean;
        const el = document.getElementById(targetId);
        if (el) {
          const navEl = document.querySelector('header');
          const navHeight = navEl ? navEl.offsetHeight : 72;
          const elementTop = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: Math.max(0, elementTop - navHeight - 18),
            behavior: 'smooth'
          });
        }
      }
    };

    const timer = setTimeout(scrollToHash, 80);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  /* Keyboard shortcut: Alt + T toggles Dark/Light theme */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key === 't') {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  const handleOpenAI = () => {
    setAiState({ mount: true, openOnMount: true });
    window.dispatchEvent(new CustomEvent('open-ai-assistant'));
  };

  return (
    <div className={styles.app}>
      <PageTransition />
      <ParticleBackground />
      <ScrollProgress />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onOpenAI={handleOpenAI}
      />

      <main className={styles.mainViewport}>
        <Hero />
        <ErrorBoundary>
          <hr className="section-divider" aria-hidden="true" />
          <Suspense fallback={<div id="about" style={{ minHeight: '220px' }} />}>
            <About />
          </Suspense>
          <Suspense fallback={<div id="statistics" style={{ minHeight: '160px' }} />}>
            <Statistics />
          </Suspense>
          <hr className="section-divider" aria-hidden="true" />
          <Suspense fallback={<div id="what-i-build" style={{ minHeight: '220px' }} />}>
            <WhatIBuild />
          </Suspense>
          <Suspense fallback={<div id="skills" style={{ minHeight: '220px' }} />}>
            <Skills />
          </Suspense>
          <hr className="section-divider" aria-hidden="true" />
          <Suspense fallback={<div id="projects" style={{ minHeight: '260px' }} />}>
            <Projects />
          </Suspense>
          <hr className="section-divider" aria-hidden="true" />
          <Suspense fallback={<div id="experience" style={{ minHeight: '180px' }} />}>
            <Experience />
          </Suspense>
          <Suspense fallback={<div id="certifications" style={{ minHeight: '180px' }} />}>
            <Certifications />
          </Suspense>
          <Suspense fallback={<div id="education" style={{ minHeight: '160px' }} />}>
            <Education />
          </Suspense>
          <hr className="section-divider" aria-hidden="true" />
          <Suspense fallback={<div id="resume" style={{ minHeight: '180px' }} />}>
            <Resume />
          </Suspense>
          <Suspense fallback={<div id="contact" style={{ minHeight: '220px' }} />}>
            <Contact />
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      {aiState.mount ? (
        <Suspense fallback={null}>
          <AIAssistant initialOpen={aiState.openOnMount} />
        </Suspense>
      ) : (
        <button
          type="button"
          className={styles.aiFabBtn}
          onClick={() => setAiState({ mount: true, openOnMount: true })}
          onMouseEnter={() => setAiState((prev) => (prev.mount ? prev : { ...prev, mount: true }))}
          title="Ask about Meet"
          aria-label="Ask about Meet"
        >
          <span className={styles.aiFabIconWrap}>
            <Bot size={20} className={styles.aiBotIcon} />
          </span>
          <span className={styles.aiFabLabel}>
            <span className={styles.aiLiveDot} />
            Ask about Meet
          </span>
          <span className={styles.aiFabBadge}>
            <Sparkles size={12} />
          </span>
        </button>
      )}
      <BackToTop />
    </div>
  );
}

export default App;
