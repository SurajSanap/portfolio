import { useEffect, useRef, useState } from 'react';
import { FiGithub, FiMenu, FiPause, FiPlay, FiSearch, FiX } from 'react-icons/fi';
import { Bio } from '../../data/constants';
import { sections } from '../navigation';
import ThemePicker from '../ThemePicker';
import {
  Brand, BrandName, Header, HeaderInner, MobileGitHub, MenuToggle,
  MotionControl, NavActions, NavItems, NavLink, SearchButton, SourceLink,
} from './NavbarStyledComponent';

const navSections = sections.slice(1);

function Navbar({
  onSearch, motionEnabled, onToggleMotion, themes, activeTheme, onThemeChange, themeBusy,
  soundMuted, onToggleSound,
}) {
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);
  const menuToggle = useRef(null);

  useEffect(() => {
    let frame = 0;
    let current = 'about';
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const nav = header.current;

    const update = () => {
      frame = 0;
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollRange)) : 0;
      nav.style.setProperty('--scroll-progress', progress);

      const activationLine = nav.offsetHeight + 40;
      const reached = targets.filter((target) => target.getBoundingClientRect().top <= activationLine);
      const atEnd = progress >= 0.995;
      const next = (atEnd ? targets[targets.length - 1] : reached[reached.length - 1])?.id ?? 'about';
      if (current !== next) {
        current = next;
        setActive(next);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const initialTarget = targets.find(({ id }) => `#${id}` === window.location.hash);
    initialTarget?.scrollIntoView();
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) menu.current.querySelector('a')?.focus();
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const motionLabel = motionEnabled ? 'Pause motion effects' : 'Resume motion effects';
  const MotionIcon = motionEnabled ? FiPause : FiPlay;

  const handleEscape = (event) => {
    if (menuOpen && event.key === 'Escape') {
      closeMenu();
      menuToggle.current.focus();
    }
  };

  return (
    <Header ref={header} onKeyDown={handleEscape}>
      <HeaderInner>
        <Brand href="#about" aria-label="Suraj Sanap, About" onClick={closeMenu}>
          <span aria-hidden="true">S<span>.</span></span>
          <BrandName>{Bio.name}</BrandName>
        </Brand>
        <NavItems ref={menu} id="primary-navigation" aria-label="Primary" $open={menuOpen}>
          {navSections.map(({ id, label }) => (
            <NavLink
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
          <MobileGitHub href={Bio.github} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            <FiGithub aria-hidden="true" /> GitHub
          </MobileGitHub>
          {onToggleMotion && (
            <MotionControl type="button" aria-pressed={motionEnabled} onClick={onToggleMotion} $mobile>
              <MotionIcon aria-hidden="true" /> Motion effects
            </MotionControl>
          )}
        </NavItems>
        <NavActions>
          <SearchButton
            type="button"
            aria-label="Quick search"
            aria-keyshortcuts="Control+K Meta+K"
            aria-haspopup="dialog"
            onClick={() => {
              closeMenu();
              onSearch();
            }}
          >
            <FiSearch aria-hidden="true" />
            <span>Search</span>
          </SearchButton>
          <SourceLink href={Bio.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <FiGithub aria-hidden="true" />
          </SourceLink>
          {onToggleMotion && (
            <MotionControl
              type="button"
              aria-label="Motion effects"
              title={motionLabel}
              aria-pressed={motionEnabled}
              onClick={onToggleMotion}
            >
              <MotionIcon aria-hidden="true" />
            </MotionControl>
          )}
          {themes?.length > 0 && onThemeChange && (
            <ThemePicker
              themes={themes}
              activeTheme={activeTheme}
              onOpen={closeMenu}
              onThemeChange={onThemeChange}
              busy={themeBusy}
              motionEnabled={motionEnabled}
              soundMuted={soundMuted}
              onToggleSound={onToggleSound}
            />
          )}
          <MenuToggle
            ref={menuToggle}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </MenuToggle>
        </NavActions>
      </HeaderInner>
    </Header>
  );
}

export default Navbar;
