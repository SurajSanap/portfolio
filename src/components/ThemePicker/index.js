import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { FiAperture, FiCheck, FiChevronDown, FiRotateCcw, FiVolume2, FiVolumeX } from 'react-icons/fi';
import './ThemePicker.css';

function ThemePicker({
  themes, activeTheme, onOpen, onThemeChange, busy, motionEnabled, soundMuted, onToggleSound,
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const picker = useRef(null);
  const trigger = useRef(null);
  const menu = useRef(null);
  const openingIndex = useRef(0);

  useLayoutEffect(() => {
    if (!open) return;
    const buttons = menu.current.querySelectorAll('button');
    buttons[openingIndex.current]?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event) => {
      if (!picker.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  const showMenu = (index = 0) => {
    openingIndex.current = index;
    onOpen?.();
    setOpen(true);
  };

  const closeMenu = () => {
    trigger.current.focus({ preventScroll: true });
    setOpen(false);
  };

  const handleMenuKeys = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeMenu();
      return;
    }

    if (event.key === 'Tab') {
      closeMenu();
      return;
    }

    const buttons = Array.from(menu.current.querySelectorAll('button'));
    const current = buttons.indexOf(document.activeElement);
    const last = buttons.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowDown': next = current === last ? 0 : current + 1; break;
      case 'ArrowUp': next = current <= 0 ? last : current - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }

    event.preventDefault();
    buttons[next]?.focus();
  };

  return (
    <div
      className="theme-picker"
      ref={picker}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="theme-picker__trigger"
        ref={trigger}
        type="button"
        aria-label="Cinematic themes"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          if (open) closeMenu();
          else showMenu();
        }}
        onKeyDown={(event) => {
          if (open || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return;
          event.preventDefault();
          showMenu(event.key === 'ArrowUp' ? themes.length + Number(Boolean(onToggleSound)) - 1 : 0);
        }}
      >
        <FiAperture aria-hidden="true" />
        <span>Themes</span>
        <FiChevronDown className="theme-picker__chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="theme-picker__panel">
          <div className="theme-picker__heading" id={`${menuId}-heading`}>Cinematic themes</div>
          <div
            ref={menu}
            role="menu"
            id={menuId}
            aria-labelledby={`${menuId}-heading`}
            onKeyDown={handleMenuKeys}
          >
            {themes.map(({ id, label, description, colors, variables, replayable }) => {
              const active = id === activeTheme;
              const replay = active && replayable && motionEnabled;
              const swatch = id === 'default' && variables
                ? `${variables['--background']} 38%, ${colors[1]} 38% 90%, ${colors[2]} 90%`
                : colors.join(', ');
              return (
                <button
                  key={id}
                  className="theme-picker__option"
                  type="button"
                  role="menuitemradio"
                  tabIndex={-1}
                  aria-label={label}
                  aria-checked={active}
                  aria-disabled={busy || undefined}
                  aria-describedby={`${menuId}-${id}`}
                  onClick={() => {
                    if (busy || (active && !replay)) return;
                    closeMenu();
                    onThemeChange(id);
                  }}
                >
                  <span
                    className="theme-picker__swatch"
                    aria-hidden="true"
                    style={{
                      backgroundColor: colors[0],
                      backgroundImage: `linear-gradient(135deg, ${swatch})`,
                    }}
                  />
                  <span className="theme-picker__copy">
                    <span className="theme-picker__label">{label}</span>
                    <span className="theme-picker__description" id={`${menuId}-${id}`}>
                      {replay ? 'Replay the scene' : description}
                    </span>
                  </span>
                  {replay && <FiRotateCcw className="theme-picker__check" aria-hidden="true" />}
                  {active && !replay && <FiCheck className="theme-picker__check" aria-hidden="true" />}
                </button>
              );
            })}
            {onToggleSound && (
              <button
                className="theme-picker__option theme-picker__sound"
                type="button"
                role="menuitemcheckbox"
                tabIndex={-1}
                aria-checked={soundMuted}
                onClick={onToggleSound}
              >
                {soundMuted ? <FiVolumeX aria-hidden="true" /> : <FiVolume2 aria-hidden="true" />}
                <span>Mute effects</span>
                {soundMuted && <FiCheck className="theme-picker__check" aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ThemePicker;
