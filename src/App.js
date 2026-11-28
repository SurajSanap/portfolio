import { ThemeProvider } from "styled-components";
import { useEffect, useLayoutEffect, useState } from "react";
import useMediaQuery from '@mui/material/useMediaQuery';
import { darkTheme } from './utils/Themes.js'
import Navbar from "./components/Navbar";
import './App.css';
import HeroSection from "./components/HeroSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ProjectDetails from "./components/ProjectDetails";
import QuickSearch from "./components/QuickSearch";

const motionPreferenceKey = 'portfolio-motion';

function readMotionPreference() {
  try {
    return window.localStorage.getItem(motionPreferenceKey) !== 'off';
  } catch {
    return true;
  }
}

function App() {
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const [searchOpen, setSearchOpen] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(readMotionPreference);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const motionEnabled = motionAllowed && !reduceMotion;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = motionEnabled ? 'on' : 'off';
    return () => { delete root.dataset.motion; };
  }, [motionEnabled]);

  const toggleMotion = () => {
    const next = !motionAllowed;
    setMotionAllowed(next);
    try {
      window.localStorage.setItem(motionPreferenceKey, next ? 'on' : 'off');
    } catch {
      // The control still works when browser storage is disabled.
    }
  };

  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
        !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' ||
        openModal.state
      ) return;

      event.preventDefault();
      setSearchOpen(true);
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [openModal.state]);

  return (
    <ThemeProvider theme={darkTheme}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar
        onSearch={() => setSearchOpen(true)}
        motionEnabled={motionEnabled}
        onToggleMotion={reduceMotion ? undefined : toggleMotion}
      />
      <main id="main-content" tabIndex={-1}>
        <HeroSection motionEnabled={motionEnabled} />
        <Projects setOpenModal={setOpenModal} />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <QuickSearch
        open={searchOpen}
        motionEnabled={motionEnabled}
        onClose={() => setSearchOpen(false)}
        onProject={(project) => setOpenModal({ state: true, project })}
      />
      {openModal.state && (
        <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} motionEnabled={motionEnabled} />
      )}
    </ThemeProvider>
  );
}

export default App;
