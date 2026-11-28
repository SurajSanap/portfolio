import { createDoomsdayVisual } from './doomsdayVisual';

const colors = ['#74dfa5', '#c0e3a5', '#a9d4c0', '#f2d69b'];
const timing = { buildUp: 2400, impact: 840, aftermath: 5350 };

test.each([[390, 28], [1440, 46]])('mounts and removes the full Doomsday scene at %i px', (width, fragments) => {
  const previousWidth = window.innerWidth;
  window.innerWidth = width;
  let visual;

  try {
    visual = createDoomsdayVisual({ colors, timing });
    const scene = document.querySelector('.doom-scene');

    expect(scene.dataset.phase).toBe('buildup');
    expect(scene.getAttribute('aria-hidden')).toBe('true');
    expect(scene.querySelector('.doom-scene__occlusion')).not.toBeNull();
    expect(scene.querySelector('.doom-scene__fracture')).not.toBeNull();
    expect(scene.querySelectorAll('.doom-scene__debris span')).toHaveLength(fragments);
    expect(scene.style.getPropertyValue('--doom-impact')).toBe('840ms');

    visual.impact();
    expect(scene.dataset.phase).toBe('impact');
    visual.aftermath();
    expect(scene.dataset.phase).toBe('aftermath');
  } finally {
    visual?.dispose();
    window.innerWidth = previousWidth;
  }
  expect(document.querySelector('.doom-scene')).toBeNull();
});

test('paints the fissure and cancels scheduled repaints when the scene is disposed', () => {
  const originalCanvasContext = window.CanvasRenderingContext2D;
  const stop = jest.fn();
  const context = {
    setTransform: jest.fn(),
    clearRect: jest.fn(),
    beginPath: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    stroke: jest.fn(),
    createLinearGradient: jest.fn(() => ({ addColorStop: stop })),
  };
  const getContext = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context);
  const repaint = jest.spyOn(window, 'requestAnimationFrame').mockReturnValue(33);
  const cancel = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  window.CanvasRenderingContext2D = function Context() {};
  let visual;

  try {
    visual = createDoomsdayVisual({ colors, timing });
    const fracture = document.querySelector('.doom-scene__fracture');
    expect(fracture.hasAttribute('data-drawn')).toBe(true);
    expect(context.stroke).toHaveBeenCalled();
    expect(stop).toHaveBeenCalledTimes(5);
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('resize'));
    expect(repaint).toHaveBeenCalledTimes(1);
    visual.dispose();
    expect(cancel).toHaveBeenCalledWith(33);
    window.dispatchEvent(new Event('resize'));
    expect(repaint).toHaveBeenCalledTimes(1);
  } finally {
    visual?.dispose();
    window.CanvasRenderingContext2D = originalCanvasContext;
    getContext.mockRestore();
    repaint.mockRestore();
    cancel.mockRestore();
  }
});
