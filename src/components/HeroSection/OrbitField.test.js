import '@testing-library/jest-dom';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../../utils/Themes';
import HeroSection from './index';

test('the portrait pulse follows the active theme and plays only while visible with motion enabled', () => {
  let observeVisibility;
  let nextFrame;
  const disconnect = jest.fn();
  const originalIntersectionObserver = window.IntersectionObserver;
  const originalResizeObserver = window.ResizeObserver;
  window.IntersectionObserver = jest.fn((callback) => {
    observeVisibility = callback;
    return { observe: jest.fn(), disconnect };
  });
  window.ResizeObserver = jest.fn(() => ({ observe: jest.fn(), disconnect }));

  const addColorStop = jest.fn();
  const context = {
    setTransform: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    ellipse: jest.fn(),
    createLinearGradient: jest.fn(() => ({ addColorStop })),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    closePath: jest.fn(),
    stroke: jest.fn(),
  };
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context);
  jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(380);
  jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(360);
  const requestFrame = jest.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    nextFrame = callback;
    return 1;
  });
  const cancelFrame = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

  function portrait(motionEnabled, themeMode, palette) {
    return (
      <ThemeProvider theme={darkTheme}>
        <HeroSection motionEnabled={motionEnabled} themeMode={themeMode} palette={palette} />
      </ThemeProvider>
    );
  }

  try {
    const { rerender } = render(portrait(true));
    const pulse = screen.getByRole('button', { name: 'Send pulse' });
    expect(requestFrame).not.toHaveBeenCalled();
    expect(context.createLinearGradient).not.toHaveBeenCalled();

    observeVisibility([{ isIntersecting: true }]);
    fireEvent.click(pulse);
    expect(pulse.parentElement).toHaveAttribute('data-pulse-active');
    nextFrame(100);
    nextFrame(148);
    expect(Number(pulse.parentElement.style.getPropertyValue('--pulse-glow'))).toBeGreaterThan(0);
    expect(context.createLinearGradient).toHaveBeenCalled();

    observeVisibility([{ isIntersecting: false }]);
    expect(cancelFrame).toHaveBeenCalledWith(1);

    addColorStop.mockClear();
    rerender(portrait(true, 'endgame', ['#a76df3', '#dba7ff', '#8f64d8', '#f1c5f9']));
    expect(screen.getByRole('region', { name: 'Suraj Sanap' })).toHaveAttribute('data-hero-theme', 'endgame');
    expect(pulse.parentElement).not.toHaveAttribute('data-pulse-active');
    observeVisibility([{ isIntersecting: true }]);
    fireEvent.click(pulse);
    nextFrame(200);
    nextFrame(248);
    expect(addColorStop).toHaveBeenCalledWith(0.44, expect.stringMatching(/^rgba\(219, 167, 255,/));

    rerender(portrait(false));
    expect(disconnect).toHaveBeenCalledTimes(4);
    expect(screen.queryByRole('button', { name: 'Send pulse' })).not.toBeInTheDocument();
    expect(screen.getByAltText('Portrait of Suraj Sanap')).toBeInTheDocument();
  } finally {
    window.IntersectionObserver = originalIntersectionObserver;
    window.ResizeObserver = originalResizeObserver;
    jest.restoreAllMocks();
  }
});

test('the loaded Doom costume glitches after the scene clears with the portrait in view', () => {
  const originalIntersectionObserver = window.IntersectionObserver;
  let reportVisibility;
  const disconnect = jest.fn();
  window.IntersectionObserver = jest.fn((callback) => {
    reportVisibility = callback;
    return { observe: jest.fn(), disconnect };
  });

  function portrait(themeMode, themeBusy, motionEnabled = true) {
    return (
      <ThemeProvider theme={darkTheme}>
        <HeroSection motionEnabled={motionEnabled} themeMode={themeMode} themeBusy={themeBusy} />
      </ThemeProvider>
    );
  }

  try {
    const { rerender, container } = render(portrait('default', false));
    expect(container.querySelector('img[alt=""]')).toBeNull();

    rerender(portrait('doomsday', true));
    const sticker = container.querySelector('img[alt=""]');
    act(() => reportVisibility([{ intersectionRatio: 1 }]));
    fireEvent.load(sticker);
    expect(sticker).not.toHaveAttribute('data-doom-glitch');

    act(() => reportVisibility([{ intersectionRatio: 0.1 }]));
    rerender(portrait('doomsday', false));
    expect(sticker).not.toHaveAttribute('data-doom-glitch');
    act(() => reportVisibility([{ intersectionRatio: 0.7 }]));
    expect(sticker).toHaveAttribute('data-doom-glitch');

    rerender(portrait('doomsday', true));
    expect(sticker).not.toHaveAttribute('data-doom-glitch');
    rerender(portrait('doomsday', false));
    expect(sticker).toHaveAttribute('data-doom-glitch');

    rerender(portrait('doomsday', false, false));
    expect(sticker).not.toBeInTheDocument();
    expect(disconnect).toHaveBeenCalled();
    expect(screen.getByAltText('Portrait of Suraj Sanap')).toBeInTheDocument();
  } finally {
    window.IntersectionObserver = originalIntersectionObserver;
  }
});
