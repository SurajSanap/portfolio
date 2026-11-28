import { createAshMask, crumbleProgress } from './ash';
import './snapVisual.css';

const surfaceSelector = 'header, footer, section, article, form, [role="dialog"], [data-snap-target]';
const controlSelector = 'a[href], button, input, textarea, select, [role="button"]';
const contentSelector = 'h1, h2, h3, h4, p, label, li, img, #about canvas';
const targetSelector = `${surfaceSelector}, ${controlSelector}, ${contentSelector}`;
const dustTones = ['#b6997f', '#c9b19b', '#9e8273', '#d6c3af'];
const emberTone = '#ffe0a3';
const imageSampleSize = 48;

function clipToViewport(rect, width, height) {
  const left = Math.max(0, rect.left);
  const right = Math.min(width, rect.right);
  const top = Math.max(0, rect.top);
  const bottom = Math.min(height, rect.bottom);
  if (right - left < 1 || bottom - top < 1) return null;
  return { left, right, top, bottom };
}

function isTransparent(color) {
  return !color || color === 'transparent'
    || /^rgba\([^)]*,\s*0\)$/.test(color) || /\/\s*0(?:%|\.0+)?\)$/.test(color);
}

function sourceFor(element, rect, visible, style, width, height) {
  if (element.matches('img, canvas')) return { type: 'image', element, rect, visible, color: style.color };
  if (element.matches(surfaceSelector)) {
    const border = parseFloat(style.borderTopWidth) > 0 ? style.borderTopColor : null;
    const gradient = style.backgroundImage?.match(/(?:rgba?|color)\([^)]+\)/g)?.find((color) => !isTransparent(color));
    const color = [style.backgroundColor, border, gradient].find((value) => !isTransparent(value));
    return { type: 'surface', element, rect, visible, color };
  }

  const lines = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  if (typeof range.getClientRects === 'function') {
    for (let node = walker.nextNode(); node && lines.length < 8; node = walker.nextNode()) {
      if (!node.nodeValue.trim()) continue;
      range.selectNodeContents(node);
      const color = getComputedStyle(node.parentElement).color;
      for (const line of range.getClientRects()) {
        const bounds = clipToViewport({
          left: Math.max(line.left, visible.left),
          right: Math.min(line.right, visible.right),
          top: Math.max(line.top, visible.top),
          bottom: Math.min(line.bottom, visible.bottom),
        }, width, height);
        if (bounds) lines.push({ bounds, color });
      }
    }
  }

  return { type: 'content', element, rect, visible, lines, color: style.color };
}

function nearbySurfaces(root) {
  const candidates = new Set(root.querySelectorAll(targetSelector));
  for (const node of document.body.children) {
    if (node === root || node.contains(root) || node.matches('script, link, style, .theme-snap-scene')) continue;
    if (node.matches(targetSelector)) candidates.add(node);
    node.querySelectorAll(targetSelector).forEach((element) => candidates.add(element));
  }
  return candidates;
}

function collectSources(root, width, height, duration, ashMask) {
  const sources = [];
  for (const element of nearbySurfaces(root)) {
    const rect = element.getBoundingClientRect();
    const visible = clipToViewport(rect, width, height);
    if (!visible) continue;

    const style = getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none' || style.opacity === '0') continue;
    const source = sourceFor(element, rect, visible, style, width, height);
    const x = (visible.right + visible.left) / (2 * width);
    const y = (visible.bottom + visible.top) / (2 * height);
    const distance = Math.hypot((x - 0.88) * 0.8, y - 0.12);
    const isCard = element.matches('[data-featured]') || (element.matches('button') && element.querySelector('img'));
    const delay = 0.028 + distance * 0.39 + Math.random() * 0.07;
    const structuralDelay = source.type === 'surface' ? 0.2 : isCard ? 0.1 : 0;
    sources.push({
      ...source,
      masked: Boolean(ashMask && (!style.maskImage || style.maskImage === 'none')),
      delay: duration * (delay + structuralDelay),
      erosion: duration * (source.type === 'surface' ? 0.28 : 0.22),
    });
  }

  const byElement = new Map(sources.map((source) => [source.element, source]));
  for (let index = sources.length - 1; index >= 0; index -= 1) {
    const source = sources[index];
    const parent = byElement.get(source.element.parentElement?.closest(targetSelector));
    if (parent) {
      parent.delay = Math.min(duration * 0.69, Math.max(parent.delay, source.delay + source.erosion * 0.16));
    }
  }

  sources.sort((first, second) => first.delay - second.delay);
  sources.slice(0, 3).forEach((source, index) => { source.delay = duration * index * 0.017; });
  return sources;
}

function makeContext(canvas, options) {
  if (typeof window.CanvasRenderingContext2D !== 'function') return null;
  try {
    return canvas.getContext('2d', options);
  } catch {
    return null;
  }
}

function readImagePixels(image, rect) {
  const isCanvas = image.tagName === 'CANVAS';
  const sourceWidth = isCanvas ? image.width : image.naturalWidth;
  const sourceHeight = isCanvas ? image.height : image.naturalHeight;
  if ((!isCanvas && !image.complete) || !sourceWidth || !sourceHeight) return null;
  const canvas = document.createElement('canvas');
  canvas.width = imageSampleSize;
  canvas.height = imageSampleSize;
  const context = makeContext(canvas, { willReadFrequently: true });
  if (!context) return null;

  const style = getComputedStyle(image);
  const imageRatio = sourceWidth / sourceHeight;
  const boxRatio = rect.width / rect.height;
  let width = imageSampleSize;
  let height = imageSampleSize;
  if (style.objectFit === 'cover') {
    width = imageSampleSize * Math.max(1, imageRatio / boxRatio);
    height = imageSampleSize * Math.max(1, boxRatio / imageRatio);
  } else if (style.objectFit === 'contain') {
    width = imageSampleSize * Math.min(1, imageRatio / boxRatio);
    height = imageSampleSize * Math.min(1, boxRatio / imageRatio);
  }
  const positionY = /(?:top|0%)$/.test(style.objectPosition) ? 0 : 0.5;

  try {
    context.drawImage(image, (imageSampleSize - width) * 0.5, (imageSampleSize - height) * positionY, width, height);
    return context.getImageData(0, 0, imageSampleSize, imageSampleSize).data;
  } catch {
    // A cross-origin image without CORS can still dissolve using its fallback color.
    return null;
  }
}

function imageColorAt(pixels, rect, x, y) {
  const sampleX = Math.max(0, Math.min(imageSampleSize - 1, Math.floor((x - rect.left) / rect.width * imageSampleSize)));
  const sampleY = Math.max(0, Math.min(imageSampleSize - 1, Math.floor((y - rect.top) / rect.height * imageSampleSize)));
  const offset = (sampleY * imageSampleSize + sampleX) * 4;
  if (pixels[offset + 3] < 45) return null;
  return `rgb(${pixels[offset]}, ${pixels[offset + 1]}, ${pixels[offset + 2]})`;
}

function makeParticle(source, pixels, duration, ashColor, wind) {
  const line = source.lines?.length && Math.random() < 0.95
    ? source.lines[Math.floor(Math.random() * source.lines.length)]
    : null;
  const bounds = line?.bounds ?? source.visible;
  let x;
  let y;
  let sampled;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    x = bounds.left + Math.random() * (bounds.right - bounds.left);
    y = bounds.top + Math.random() * (bounds.bottom - bounds.top);
    if (!pixels) break;
    sampled = imageColorAt(pixels, source.rect, x, y);
    if (sampled) break;
  }
  if (pixels && !sampled) return null;

  const localX = (x - source.rect.left) / source.rect.width;
  const localY = (y - source.rect.top) / source.rect.height;
  const edge = crumbleProgress(localX, localY, source.masked);
  const start = source.delay + source.erosion * (edge + (Math.random() - 0.5) * 0.07);
  const mass = Math.random();
  const shard = mass > 0.84;
  const glint = mass < 0.065;
  const color = sampled ?? line?.color ?? source.color;
  return {
    x,
    y,
    start,
    lifetime: Math.min(duration - start, duration * (0.14 + Math.random() * 0.17)),
    drift: wind * (96 + Math.random() * 148) * (shard ? 0.75 : 1),
    rise: wind * (34 + Math.random() * 96),
    size: shard ? 2.1 + Math.random() * 2.65 : 0.55 + Math.random() ** 1.5 * 1.7,
    curl: 8 + Math.random() * 20,
    phase: y * 0.018 - x * 0.008 + Math.random() * 0.75,
    slope: -0.34 + (Math.random() - 0.5) * 0.52,
    color: isTransparent(color) ? ashColor : color,
    ashColor,
    shard,
    glint,
  };
}

function makeParticles(sources, width, duration, colors) {
  const palette = [...dustTones, ...colors];
  const budget = width < 680 ? 640 : 1150;
  const wind = Math.min(1.25, Math.max(0.64, width / 920));
  const emitters = sources.filter(({ type, color }) => type !== 'surface' || color);
  const total = emitters.reduce((accumulator, source) => {
    const { left, top, right, bottom } = source.visible;
    const areaWeight = Math.sqrt((right - left) * (bottom - top));
    source.weight = 16 + (source.type === 'surface' ? 0.36 : 1) * areaWeight;
    return accumulator + source.weight;
  }, 0);
  const particles = [];
  for (const source of emitters) {
    const count = Math.floor(budget * source.weight / total);
    if (count === 0) continue;
    const pixels = source.type === 'image' ? readImagePixels(source.element, source.rect) : null;
    for (let index = 0; index < count; index += 1) {
      const color = palette[(particles.length + index) % palette.length];
      const particle = makeParticle(source, pixels, duration, color, wind);
      if (particle) particles.push(particle);
    }
  }
  return particles.sort((first, second) => first.start - second.start);
}

function renderDust(context, particles, width, height, elapsed) {
  context.clearRect(0, 0, width, height);
  for (const particle of particles) {
    if (elapsed < particle.start) break;
    const progress = (elapsed - particle.start) / particle.lifetime;
    if (progress >= 1) continue;

    const drift = progress * (0.72 + 0.28 * progress);
    const gust = Math.sin(particle.phase + progress * 5);
    const x = particle.x + drift * (particle.drift + gust * particle.curl * 0.6);
    const y = particle.y - progress * particle.rise + drift * gust * particle.curl;
    const size = particle.size * (1 - progress * 0.74);
    const streak = size * (particle.shard ? 1.45 : 1.1 + progress * 1.8);
    context.globalAlpha = Math.min(progress * 23, 1) * (1 - progress) ** 1.38;
    context.fillStyle = particle.glint && progress > 0.18 && progress < 0.29
      ? emberTone : progress < 0.58 ? particle.color : particle.ashColor;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + streak, y + streak * particle.slope);
    context.lineTo(x + size * (particle.shard ? 0.75 : 0.48), y + size * (particle.shard ? 1.1 : 0.56));
    context.lineTo(x - size * 0.28, y + size * 0.42);
    context.closePath();
    context.fill();
  }
  context.globalAlpha = 1;
}

export function createSnapVisual({ root, colors = [], duration = 5000 }) {
  let frame;
  let canvas;
  let sources = [];
  let started = false;
  let disposed = false;

  return {
    start() {
      if (!root || started || disposed) return;
      started = true;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const supportsMask = window.CSS?.supports?.('mask-image', 'linear-gradient(black, transparent)');
      const ashMask = supportsMask === false ? null : createAshMask();
      sources = collectSources(root, width, height, duration, ashMask);
      canvas = document.createElement('canvas');
      const context = makeContext(canvas);
      const particles = context ? makeParticles(sources, width, duration, colors) : [];

      for (const source of sources) {
        const element = source.element;
        element.dataset.snapCrumble = source.masked ? 'mask' : 'clip';
        element.style.setProperty('--snap-crumble-delay', `${source.delay}ms`);
        element.style.setProperty('--snap-crumble-duration', `${source.erosion}ms`);
        if (element.dataset.snapCrumble === 'mask') element.style.setProperty('--snap-crumble-mask', ashMask);
      }

      if (!context || !particles.length) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      canvas.className = 'theme-snap-dust';
      canvas.setAttribute('aria-hidden', 'true');
      context.scale(ratio, ratio);
      document.body.appendChild(canvas);

      const from = performance.now();
      const tick = (now) => {
        const elapsed = now - from;
        if (disposed || elapsed >= duration) {
          canvas.remove();
          return;
        }
        renderDust(context, particles, width, height, elapsed);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    },
    dispose() {
      disposed = true;
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      canvas?.remove();
      for (const { element } of sources) {
        delete element.dataset.snapCrumble;
        element.style.removeProperty('--snap-crumble-delay');
        element.style.removeProperty('--snap-crumble-duration');
        element.style.removeProperty('--snap-crumble-mask');
      }
      sources = [];
    },
  };
}
