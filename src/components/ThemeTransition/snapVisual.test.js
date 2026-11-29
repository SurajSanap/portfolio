import { createSnapVisual } from './snapVisual';
import { crumbleProgress } from './ash';

const duration = 5000;

function putInViewport(element, left, top, width, height) {
  element.getBoundingClientRect = () => ({
    left, top, width, height, right: left + width, bottom: top + height,
  });
}

test.each([390, 1440])('the snap staggers visible content at %ipx and cleans up without moving it', (width) => {
  const previousWidth = window.innerWidth;
  window.innerWidth = width;
  const root = document.createElement('div');
  root.innerHTML = `
    <header><button>Navigation</button></header>
    <main><section><h1>Portfolio</h1><button><img alt="Project"></button></section></main>
    <footer><a href="#about">About</a></footer>
  `;
  const floating = document.createElement('button');
  floating.textContent = 'Floating control';
  document.body.append(root, floating);

  const targets = [...root.querySelectorAll('header, button, section, h1, img, footer, a'), floating];
  targets.forEach((element, index) => putInViewport(element, 30 + index * 9, 50 + index * 10, 160, 45));
  putInViewport(root.querySelector('section'), -25, -610, width + 50, 1070);
  const offscreen = document.createElement('article');
  putInViewport(offscreen, 30, window.innerHeight + 40, 600, 260);
  root.appendChild(offscreen);

  const visual = createSnapVisual({ root, duration });
  try {
    visual.prepare();
    expect(targets.every((element) => !element.hasAttribute('data-snap-crumble'))).toBe(true);
    visual.start();
    expect(targets.every((element) => element.hasAttribute('data-snap-crumble'))).toBe(true);
    expect(offscreen.hasAttribute('data-snap-crumble')).toBe(false);
    const delays = targets.map((element) => parseFloat(element.style.getPropertyValue('--snap-crumble-delay')));
    expect(Math.min(...delays)).toBe(0);
    expect(Math.max(...delays)).toBeGreaterThan(1000);
    expect(new Set(delays).size).toBeGreaterThan(3);

    visual.dispose();
    expect(targets.every((element) => !element.hasAttribute('data-snap-crumble'))).toBe(true);
    expect(targets.every((element) => !element.style.getPropertyValue('--snap-crumble-delay'))).toBe(true);
    expect(root.querySelector('footer a').getAttribute('href')).toBe('#about');
    expect(floating.isConnected).toBe(true);
  } finally {
    visual.dispose();
    root.remove();
    floating.remove();
    window.innerWidth = previousWidth;
  }
});

test('crumble skips content that is fully clipped by its scroll container', () => {
  const root = document.createElement('div');
  const panel = document.createElement('div');
  panel.style.overflowY = 'hidden';
  const clipped = document.createElement('button');
  putInViewport(panel, 0, 10, 160, 40);
  putInViewport(clipped, 0, 80, 160, 40);
  panel.append(clipped);
  root.append(panel);
  document.body.append(root);

  const visual = createSnapVisual({ root, duration });
  try {
    visual.start();
    expect(clipped.hasAttribute('data-snap-crumble')).toBe(false);
  } finally {
    visual.dispose();
    root.remove();
  }
});

test('the dust release travels with each visible fracture edge from right to left', () => {
  for (const masked of [true, false]) {
    const right = crumbleProgress(0.9, 0.34, masked);
    const left = crumbleProgress(0.1, 0.34, masked);
    expect(right).toBeGreaterThan(0);
    expect(left).toBeGreaterThan(right);
    expect(left).toBeLessThan(1);
    expect(crumbleProgress(0.5, 0.18, masked)).not.toBe(crumbleProgress(0.5, 0.8, masked));
  }
});

test.each([
  ['project image', 48, false],
  ['portrait', 96, true],
])('the %s breaks into particles made from its image pixels', (_, sampleSize, portrait) => {
  const previousContext = window.CanvasRenderingContext2D;
  window.CanvasRenderingContext2D = function CanvasContext() {};
  const imageContext = {
    drawImage: jest.fn(),
    getImageData: jest.fn(() => ({
      data: Uint8ClampedArray.from({ length: sampleSize ** 2 * 4 }, (_, index) => [15, 45, 220, 255][index % 4]),
    })),
  };
  const dustContext = Object.fromEntries(
    ['scale', 'clearRect', 'fillRect', 'save', 'translate', 'rotate', 'drawImage', 'restore']
      .map((method) => [method, jest.fn()]),
  );
  const maskContext = {
    createImageData: (width, height) => ({ data: new Uint8ClampedArray(width * height * 4) }),
    putImageData: jest.fn(),
  };
  const contexts = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (_, options) {
    if (options) return imageContext;
    return this.width === 720 ? maskContext : dustContext;
  });
  const mask = jest.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,AA==');
  const random = jest.spyOn(Math, 'random').mockReturnValue(portrait ? 0.8 : 0.5);
  const clock = jest.spyOn(performance, 'now').mockReturnValue(0);
  const frames = jest.spyOn(window, 'requestAnimationFrame').mockReturnValue(1);
  const cancel = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  const root = document.createElement('div');
  const frame = document.createElement('div');
  const photo = document.createElement('div');
  const image = document.createElement('img');
  Object.defineProperties(image, {
    naturalWidth: { value: 160 },
    naturalHeight: { value: 120 },
    complete: { value: true },
  });
  putInViewport(image, 120, 130, 160, 120);
  if (portrait) {
    frame.dataset.snapTarget = '';
    photo.dataset.snapPortrait = '';
    image.style.maskImage = 'linear-gradient(#000 71%, transparent 96%)';
    putInViewport(frame, 120, 130, 160, 120);
    putInViewport(photo, 120, 130, 160, 120);
    photo.append(image);
    frame.append(photo);
    root.append(frame);
  } else {
    root.append(image);
  }
  document.body.appendChild(root);

  const visual = createSnapVisual({ root, duration });
  try {
    visual.start();
    expect(imageContext.drawImage).toHaveBeenCalledWith(image, 0, 0, sampleSize, sampleSize);
    expect(document.querySelector('.theme-snap-dust')).toBeTruthy();
    frames.mock.calls[0][0](800);
    if (portrait) {
      expect(photo.dataset.snapCrumble).toBe('mask');
      expect(image.dataset.snapCrumble).toBeUndefined();
      const timing = (element, name) => parseFloat(element.style.getPropertyValue(`--snap-crumble-${name}`));
      expect(timing(frame, 'delay')).toBeGreaterThanOrEqual(timing(photo, 'delay') + timing(photo, 'duration'));
      expect(dustContext.drawImage.mock.calls[0][0].width).toBe(sampleSize);
      expect(dustContext.drawImage.mock.calls[0].slice(3, 5)).toEqual([3, 3]);
    } else {
      expect(dustContext.fillRect).toHaveBeenCalled();
      expect(dustContext.fillStyle).toBe('rgb(15, 45, 220)');
    }

    visual.dispose();
    expect(cancel).toHaveBeenCalledWith(1);
    expect(document.querySelector('.theme-snap-dust')).toBeNull();
    expect(photo.dataset.snapCrumble).toBeUndefined();
  } finally {
    visual.dispose();
    root.remove();
    contexts.mockRestore();
    mask.mockRestore();
    random.mockRestore();
    clock.mockRestore();
    frames.mockRestore();
    cancel.mockRestore();
    window.CanvasRenderingContext2D = previousContext;
  }
});
