import { ThemeProvider } from "styled-components";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from 'react-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { portfolioThemes } from './utils/Themes.js';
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
import { playThemeTransition } from './components/ThemeTransition';

const motionPreferenceKey = 'portfolio-motion';
const themePreferenceKey = 'portfolio-theme';

function readMotionPreference() {
  try {
    return window.localStorage.getItem(motionPreferenceKey) !== 'off';
  } catch {
    return true;
  }
}

function readThemePreference() {
  try {
    const saved = window.localStorage.getItem(themePreferenceKey);
    return portfolioThemes.find(({ id }) => id === saved) ?? portfolioThemes[0];
  } catch {
    return portfolioThemes[0];
  }
}

function App() {
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const [searchOpen, setSearchOpen] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(readMotionPreference);
  const [theme, setTheme] = useState(readThemePreference);
  const [themeBusy, setThemeBusy] = useState(false);
  const changingTheme = useRef(false);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const motionEnabled = motionAllowed && !reduceMotion;

  useLayoutEffect(() => {
    const root = document.documentElement;
    const browserThemeColor = document.querySelector('meta[name="theme-color"]');
    const previousBrowserColor = browserThemeColor?.content;
    const entries = Object.entries(theme.variables);
    root.dataset.theme = theme.id;
    entries.forEach(([name, value]) => root.style.setProperty(name, value));
    if (browserThemeColor) browserThemeColor.content = theme.styled.bg;
    return () => {
      delete root.dataset.theme;
      entries.forEach(([name]) => root.style.removeProperty(name));
      if (browserThemeColor) browserThemeColor.content = previousBrowserColor;
    };
  }, [theme]);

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

  const changeTheme = async (id) => {
    const next = portfolioThemes.find((option) => option.id === id);
    if (!next || next === theme || changingTheme.current) return;

    const apply = () => {
      setTheme(next);
      try {
        window.localStorage.setItem(themePreferenceKey, next.id);
      } catch {
        // Theme selection still works when browser storage is disabled.
      }
    };

    if (!motionEnabled || document.hidden) {
      apply();
      return;
    }

    changingTheme.current = true;
    setThemeBusy(true);
    try {
      await playThemeTransition({
        mode: next.id,
        colors: next.colors,
        apply: () => flushSync(apply),
      });
    } catch {
      apply();
    } finally {
      changingTheme.current = false;
      setThemeBusy(false);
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
    <ThemeProvider theme={theme.styled}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar
        onSearch={() => setSearchOpen(true)}
        motionEnabled={motionEnabled}
        onToggleMotion={reduceMotion ? undefined : toggleMotion}
        themes={portfolioThemes}
        activeTheme={theme.id}
        onThemeChange={changeTheme}
        themeBusy={themeBusy}
      />
      <main id="main-content" tabIndex={-1}>
        <HeroSection motionEnabled={motionEnabled} themeMode={theme.id} palette={theme.colors} />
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
