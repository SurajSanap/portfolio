import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from '../../utils/Themes';
import HeroSection from './index';

test('the portrait pulse plays only on screen and the renderer stops when motion is paused', () => {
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

  const context = {
    setTransform: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    arc: jest.fn(),
    fill: jest.fn(),
    ellipse: jest.fn(),
    createLinearGradient: jest.fn(() => ({ addColorStop: jest.fn() })),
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

  function portrait(motionEnabled) {
    return (
      <ThemeProvider theme={darkTheme}>
        <HeroSection motionEnabled={motionEnabled} />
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
    nextFrame(100);
    nextFrame(148);
    expect(Number(pulse.parentElement.style.getPropertyValue('--pulse-glow'))).toBeGreaterThan(0);
    expect(context.createLinearGradient).toHaveBeenCalled();

    observeVisibility([{ isIntersecting: false }]);
    expect(cancelFrame).toHaveBeenCalledWith(1);
    rerender(portrait(false));
    expect(disconnect).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('button', { name: 'Send pulse' })).not.toBeInTheDocument();
    expect(screen.getByAltText('Portrait of Suraj Sanap')).toBeInTheDocument();
  } finally {
    window.IntersectionObserver = originalIntersectionObserver;
    window.ResizeObserver = originalResizeObserver;
    jest.restoreAllMocks();
  }
});
