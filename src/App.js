import { ThemeProvider } from "styled-components";
import { useEffect, useState } from "react";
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

function App() {
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const [searchOpen, setSearchOpen] = useState(false);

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
      <Navbar onSearch={() => setSearchOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <Projects setOpenModal={setOpenModal} />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <QuickSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onProject={(project) => setOpenModal({ state: true, project })}
      />
      {openModal.state && <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />}
    </ThemeProvider>
  );
}

export default App;
