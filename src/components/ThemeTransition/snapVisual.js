import { createAshMask, crumbleProgress } from './ash';
import './snapVisual.css';

const surfaceSelector = 'header, footer, section, article, form, [role="dialog"], [data-snap-target]';
const controlSelector = 'a[href], button, input, textarea, select, [role="button"]';
const portraitSelector = '[data-snap-portrait]';
const contentSelector = `h1, h2, h3, h4, p, label, li, img, #about canvas, ${portraitSelector}`;
const targetSelector = `${surfaceSelector}, ${controlSelector}, ${contentSelector}`;
const dustTones = ['#b6997f', '#c9b19b', '#9e8273', '#d6c3af'];
const lightDustTones = ['#827369', '#998980', '#736b69', '#a59790'];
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

function textFragments(element, visible, width, height) {
  const fragments = [];
  let totalArea = 0;
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  if (typeof range.getClientRects !== 'function') return fragments;
  for (let node = walker.nextNode(); node && fragments.length < 48; node = walker.nextNode()) {
    if (!node.nodeValue.trim() || node.parentElement.closest(targetSelector) !== element) continue;
    const style = getComputedStyle(node.parentElement);
    for (const word of node.nodeValue.matchAll(/\S+/gu)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      for (const box of range.getClientRects()) {
        const inset = Math.min(box.height * 0.16, 4);
        const bounds = clipToViewport({
          left: Math.max(box.left, visible.left),
          right: Math.min(box.right, visible.right),
          top: Math.max(box.top + inset, visible.top),
          bottom: Math.min(box.bottom - inset, visible.bottom),
        }, width, height);
        if (!bounds) continue;
        totalArea += (bounds.right - bounds.left) * (bounds.bottom - bounds.top);
        fragments.push({ bounds, color: style.color, area: totalArea });
      }
      if (fragments.length >= 48) break;
    }
  }
  return fragments;
}

function sourceFor(element, rect, visible, style, width, height) {
  const portrait = element.matches(portraitSelector);
  if (portrait || element.matches('img, canvas')) {
    const image = portrait ? element.querySelector('img') : element;
    return { type: 'image', portrait, image, element, rect, visible, color: style.color };
  }
  if (element.matches(surfaceSelector)) {
    const border = parseFloat(style.borderTopWidth) > 0 ? style.borderTopColor : null;
    const gradient = style.backgroundImage?.match(/(?:rgba?|color)\([^)]+\)/g)?.find((color) => !isTransparent(color));
    const color = [style.backgroundColor, border, gradient].find((value) => !isTransparent(value));
    return { type: 'surface', element, rect, visible, color };
  }

  const fragments = textFragments(element, visible, width, height);
  return { type: 'content', element, rect, visible, fragments, color: style.color };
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

function visibleBounds(element, rect, width, height, overflowClips) {
  const visible = clipToViewport(rect, width, height);
  if (!visible) return null;
  for (let ancestor = element.parentElement; ancestor && ancestor !== document.body; ancestor = ancestor.parentElement) {
    if (!overflowClips.has(ancestor)) {
      const { overflowX, overflowY } = getComputedStyle(ancestor);
      const clipX = /^(hidden|clip|auto|scroll)$/.test(overflowX);
      const clipY = /^(hidden|clip|auto|scroll)$/.test(overflowY);
      overflowClips.set(ancestor, clipX || clipY
        ? { clipX, clipY, rect: ancestor.getBoundingClientRect() } : null);
    }
    const clip = overflowClips.get(ancestor);
    if (clip?.clipX) {
      visible.left = Math.max(visible.left, clip.rect.left);
      visible.right = Math.min(visible.right, clip.rect.right);
    }
    if (clip?.clipY) {
      visible.top = Math.max(visible.top, clip.rect.top);
      visible.bottom = Math.min(visible.bottom, clip.rect.bottom);
    }
  }
  return clipToViewport(visible, width, height);
}

function collectSources(root, width, height, duration, ashMask) {
  const sources = [];
  const overflowClips = new Map();
  for (const element of nearbySurfaces(root)) {
    if (element.matches('img') && element.parentElement.matches(portraitSelector)) continue;
    const rect = element.getBoundingClientRect();
    const visible = visibleBounds(element, rect, width, height, overflowClips);
    if (!visible) continue;

    const style = getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none' || style.opacity === '0') continue;
    const source = sourceFor(element, rect, visible, style, width, height);
    const x = (visible.right + visible.left) / (2 * width);
    const y = (visible.bottom + visible.top) / (2 * height);
    const distance = Math.hypot((x - 0.88) * 0.8, y - 0.12);
    const isCard = element.matches('[data-featured]') || (element.matches('button') && element.querySelector('img'));
    const delay = 0.04 + distance * 0.38 + Math.random() * 0.05;
    const structuralDelay = source.type === 'surface' ? 0.2 : isCard ? 0.12 : 0;
    sources.push({
      ...source,
      masked: Boolean(ashMask && (!style.maskImage || style.maskImage === 'none')),
      delay: duration * (source.portrait ? Math.min(delay, 0.33) : delay + structuralDelay),
      erosion: duration * (source.portrait ? 0.32 : source.type === 'surface' ? 0.25 : 0.24),
    });
  }

  const byElement = new Map(sources.map((source) => [source.element, source]));
  const parents = sources.map(({ element }) => byElement.get(element.parentElement?.closest(targetSelector)));
  const containers = new Set(parents);
  sources.filter((source) => source.type !== 'surface' && !containers.has(source))
    .sort((first, second) => first.delay - second.delay)
    .slice(0, 3).forEach((source, index) => { source.delay = duration * index * 0.022; });
  for (let index = sources.length - 1; index >= 0; index -= 1) {
    const source = sources[index];
    const parent = parents[index];
    if (parent) {
      const childTail = source.delay + source.erosion * (source.portrait ? 1 : 0.58);
      parent.delay = Math.min(duration * 0.71, Math.max(parent.delay, childTail));
    }
  }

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

function sampleImage(image, rect, size) {
  if (!image) return null;
  const isCanvas = image.tagName === 'CANVAS';
  const sourceWidth = isCanvas ? image.width : image.naturalWidth;
  const sourceHeight = isCanvas ? image.height : image.naturalHeight;
  if ((!isCanvas && !image.complete) || !sourceWidth || !sourceHeight) return null;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = makeContext(canvas, { willReadFrequently: true });
  if (!context) return null;

  const style = getComputedStyle(image);
  const imageRatio = sourceWidth / sourceHeight;
  const boxRatio = rect.width / rect.height;
  let width = size;
  let height = size;
  if (style.objectFit === 'cover') {
    width = size * Math.max(1, imageRatio / boxRatio);
    height = size * Math.max(1, boxRatio / imageRatio);
  } else if (style.objectFit === 'contain') {
    width = size * Math.min(1, imageRatio / boxRatio);
    height = size * Math.min(1, boxRatio / imageRatio);
  }
  const positionY = /(?:top|0%)$/.test(style.objectPosition) ? 0 : 0.5;

  try {
    context.drawImage(image, (size - width) * 0.5, (size - height) * positionY, width, height);
    return { canvas, size, pixels: context.getImageData(0, 0, size, size).data };
  } catch {
    // A cross-origin image without CORS can still dissolve using its fallback color.
    return null;
  }
}

function imagePixelAt({ size, pixels }, rect, x, y, minimumAlpha) {
  const sampleX = Math.max(0, Math.min(size - 1, Math.floor((x - rect.left) / rect.width * size)));
  const sampleY = Math.max(0, Math.min(size - 1, Math.floor((y - rect.top) / rect.height * size)));
  const offset = (sampleY * size + sampleX) * 4;
  if (pixels[offset + 3] < minimumAlpha) return null;
  return { x: sampleX, y: sampleY, color: `rgb(${pixels[offset]}, ${pixels[offset + 1]}, ${pixels[offset + 2]})` };
}

function colorAgainstBackdrop(color, ashColor, lightBackdrop) {
  if (isTransparent(color)) return ashColor;
  if (!lightBackdrop) return color;
  const rgb = /^rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(color);
  if (!rgb) return color;
  const channels = rgb.slice(1).map(Number);
  if (Math.min(...channels) < 205) return color;
  return `rgb(${channels.map((channel) => Math.round(channel * 0.53 + 25)).join(', ')})`;
}

function makeParticle(source, image, duration, ashColor, wind, lightBackdrop) {
  const fragments = source.fragments;
  const textArea = fragments?.[fragments.length - 1]?.area;
  const pick = textArea && Math.random() * textArea;
  const fragment = pick ? fragments.find(({ area }) => area >= pick) : null;
  const bounds = fragment?.bounds ?? source.visible;
  let x;
  let y;
  let sampled;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    x = bounds.left + Math.random() * (bounds.right - bounds.left);
    y = bounds.top + Math.random() * (bounds.bottom - bounds.top);
    if (!image) break;
    sampled = imagePixelAt(image, source.rect, x, y, source.portrait ? 160 : 45);
    if (sampled) break;
  }
  if (image && !sampled) return null;

  const localX = (x - source.rect.left) / source.rect.width;
  const localY = (y - source.rect.top) / source.rect.height;
  const edge = crumbleProgress(localX, localY, source.masked);
  const start = Math.max(0, source.delay + source.erosion * (edge + (Math.random() - 0.5) * 0.055));
  const kind = Math.random();
  const haze = kind < 0.105;
  const shard = kind > (source.portrait ? 0.76 : 0.86);
  const depth = 0.45 + Math.random() * 1.1;
  const color = colorAgainstBackdrop(sampled?.color ?? fragment?.color ?? source.color, ashColor, lightBackdrop);
  return {
    x,
    y,
    start,
    lifetime: Math.min(duration - start, duration * ((haze ? 0.22 : 0.17) + Math.random() * 0.17)),
    drift: wind * depth * (90 + Math.random() * 100),
    lift: wind * depth * (42 + Math.random() * 59),
    curl: depth * (8 + Math.random() * 24),
    phase: y * 0.013 - x * 0.006 + Math.random() * 0.7,
    size: haze ? 12 + depth * 12 : shard ? 1.7 + depth * 1.45 : 0.65 + depth * 0.85,
    rotation: (Math.random() - 0.5) * 5.2,
    color,
    ashColor,
    shard,
    haze,
    photoFragment: source.portrait && shard && sampled ? { image, pixel: sampled } : null,
  };
}

function makeParticles(sources, width, duration, colors, lightBackdrop) {
  const palette = lightBackdrop ? lightDustTones : [...dustTones, ...colors];
  const budget = width < 680 ? 920 : 1760;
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
    let count = Math.floor(budget * source.weight / total);
    if (source.portrait) {
      const { left, top, right, bottom } = source.visible;
      const visibleFraction = (right - left) * (bottom - top) / (source.rect.width * source.rect.height);
      count += Math.round((width < 680 ? 360 : 780) * Math.sqrt(visibleFraction));
    }
    if (count === 0) continue;
    const image = source.type === 'image' ? sampleImage(source.image, source.rect, source.portrait ? 96 : imageSampleSize) : null;
    for (let index = 0; index < count; index += 1) {
      const color = palette[(particles.length + index) % palette.length];
      const particle = makeParticle(source, image, duration, color, wind, lightBackdrop);
      if (particle) particles.push(particle);
    }
  }
  return particles.sort((first, second) => first.start - second.start);
}

function createDustCloud(color) {
  const cloud = document.createElement('canvas');
  const size = 48;
  cloud.width = cloud.height = size;
  const context = makeContext(cloud);
  if (!context || typeof context.createRadialGradient !== 'function') return null;
  const center = size / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  return cloud;
}

function drawPhotoFragment(context, { image, pixel }, x, y, size, angle) {
  const tile = 3;
  const left = Math.max(0, Math.min(image.size - tile, pixel.x - 1));
  const top = Math.max(0, Math.min(image.size - tile, pixel.y - 1));
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.drawImage(image.canvas, left, top, tile, tile, -size, -size * 0.65, size * 2, size * 1.3);
  context.restore();
}

function renderDust(context, particles, cloud, width, height, elapsed, firstVisible) {
  context.clearRect(0, 0, width, height);
  while (firstVisible < particles.length && particles[firstVisible].start + particles[firstVisible].lifetime <= elapsed) {
    firstVisible += 1;
  }
  const windPhase = elapsed * 0.0025;
  for (let index = firstVisible; index < particles.length; index += 1) {
    const particle = particles[index];
    if (elapsed < particle.start) break;
    const progress = (elapsed - particle.start) / particle.lifetime;
    if (progress >= 1) continue;

    const drive = 1 - (1 - progress) ** 1.32;
    const shear = Math.sin(particle.phase + windPhase) * particle.curl * progress;
    const x = particle.x + drive * particle.drift + shear * 0.5;
    const y = particle.y - drive * particle.lift + shear + (particle.shard ? 23 * progress * progress : 0);
    const alpha = Math.min(progress * 30, 1) * (1 - progress) ** 1.34;
    if (particle.haze && cloud) {
      const spread = particle.size * (0.18 + 1.5 * progress);
      context.globalAlpha = alpha * Math.sin(progress * Math.PI) * 0.16;
      context.drawImage(cloud, x - spread, y - spread * 0.56, spread * 2, spread * 1.12);
      continue;
    }

    const size = (particle.haze ? 0.9 : particle.size) * (1 - progress * 0.65);
    context.globalAlpha = alpha;
    context.fillStyle = progress < 0.5 ? particle.color : particle.ashColor;
    if (!particle.shard) {
      context.fillRect(x, y, size * (1 + progress * 0.65), size);
      continue;
    }

    const angle = progress * particle.rotation - 0.25;
    if (particle.photoFragment && progress < 0.5) {
      drawPhotoFragment(context, particle.photoFragment, x, y, size, angle);
      continue;
    }
    const turnX = Math.cos(angle) * size;
    const turnY = Math.sin(angle) * size;
    context.beginPath();
    context.moveTo(x - turnX * 0.53, y - turnY * 0.53);
    context.lineTo(x + turnX, y + turnY);
    context.lineTo(x + turnY * 0.52, y - turnX * 0.52);
    context.lineTo(x - turnX * 0.32 - turnY * 0.18, y - turnY * 0.32 + turnX * 0.18);
    context.closePath();
    context.fill();
  }
  context.globalAlpha = 1;
  return firstVisible;
}

export function createSnapVisual({ root, colors = [], duration = 5000 }) {
  let frame;
  let canvas;
  let sources = [];
  let particles = [];
  let context;
  let cloud;
  let ashMask;
  let width;
  let height;
  let prepared = false;
  let started = false;
  let disposed = false;

  function prepare() {
    if (!root || prepared || disposed) return;
    prepared = true;
    width = window.innerWidth;
    height = window.innerHeight;
    const supportsMask = window.CSS?.supports?.('mask-image', 'linear-gradient(black, transparent)');
    ashMask = supportsMask === false ? null : createAshMask();
    sources = collectSources(root, width, height, duration, ashMask);
    canvas = document.createElement('canvas');
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(3200000 / (width * height)));
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    context = makeContext(canvas);
    if (!context) return;

    const lightBackdrop = document.documentElement.dataset.theme === 'default';
    particles = makeParticles(sources, width, duration, colors, lightBackdrop);
    if (!particles.length) return;
    cloud = createDustCloud(lightBackdrop ? '#715f55' : '#b19a89');
    canvas.className = 'theme-snap-dust';
    canvas.setAttribute('aria-hidden', 'true');
    context.scale(ratio, ratio);
  }

  return {
    prepare,
    start() {
      if (!root || started || disposed) return;
      prepare();
      started = true;

      for (const source of sources) {
        const element = source.element;
        element.dataset.snapCrumble = source.masked ? 'mask' : 'clip';
        element.style.setProperty('--snap-crumble-delay', `${source.delay}ms`);
        element.style.setProperty('--snap-crumble-duration', `${source.erosion}ms`);
        if (element.dataset.snapCrumble === 'mask') element.style.setProperty('--snap-crumble-mask', ashMask);
      }

      if (!context || !particles.length) return;
      document.body.appendChild(canvas);

      const from = performance.now();
      let firstVisible = 0;
      const tick = (now) => {
        const elapsed = now - from;
        if (disposed || elapsed >= duration) {
          canvas.remove();
          return;
        }
        firstVisible = renderDust(context, particles, cloud, width, height, elapsed, firstVisible);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    },
    dispose() {
      disposed = true;
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      canvas?.remove();
      if (started) {
        for (const { element } of sources) {
          delete element.dataset.snapCrumble;
          element.style.removeProperty('--snap-crumble-delay');
          element.style.removeProperty('--snap-crumble-duration');
          element.style.removeProperty('--snap-crumble-mask');
        }
      }
      sources = [];
      particles = [];
      cloud = null;
    },
  };
}
