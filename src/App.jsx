import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import ResumeBanner from './components/ResumeBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { handleResumeDownload } from './utils/resume';

export default function App() {
  const [toast, setToast] = useState(null);

  const notify = useCallback((payload) => {
    setToast(payload);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const onDownloadResume = useCallback(() => {
    handleResumeDownload(notify);
  }, [notify]);

  return (
    <div className="bg-grid-pattern relative min-h-screen overflow-x-clip">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar onDownloadResume={onDownloadResume} />

      <main id="main-content">
        <Hero onDownloadResume={onDownloadResume} />
        <About />
        <Skills />
        <Projects onNotify={notify} />
        <Education />
        <Experience />
        <Achievements />
        <ResumeBanner onDownloadResume={onDownloadResume} />
        <Contact onNotify={notify} />
      </main>

      <Footer />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
