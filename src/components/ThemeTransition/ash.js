const visibleContent = [
  '#root header',
  '#root main h1',
  '#root main h2',
  '#root main h3',
  '#root main p',
  '#root main article',
  '#root main img',
  '#root main button',
  '#root footer',
].join(', ');

let cachedMask;

function contextFor(canvas) {
  if (typeof window.CanvasRenderingContext2D !== 'function') return null;
  try {
    return canvas.getContext('2d');
  } catch {
    return null;
  }
}

export function createAshMask() {
  if (cachedMask) return cachedMask;
  const canvas = document.createElement('canvas');
  const width = 720;
  const height = 240;
  canvas.width = width;
  canvas.height = height;
  const context = contextFor(canvas);
  if (!context) return null;

  const pixels = context.createImageData(width, height);
  for (let y = 0; y < height; y += 1) {
    const drift = 0.019 * Math.sin(y * 0.083) + 0.012 * Math.sin(y * 0.31) + 0.017 * y / height;
    for (let x = 0; x < width; x += 1) {
      const edge = 0.5 + drift + (Math.random() - 0.5) * 0.103;
      pixels.data[(y * width + x) * 4 + 3] = x / width < edge ? 255 : 0;
    }
  }
  context.putImageData(pixels, 0, 0);
  cachedMask = `url("${canvas.toDataURL()}")`;
  return cachedMask;
}

export function createAshOverlay(colors, duration) {
  const canvas = document.createElement('canvas');
  const context = contextFor(canvas);
  if (!context) return null;
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (!width || !height) return null;

  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.ceil(width * ratio);
  canvas.height = Math.ceil(height * ratio);
  canvas.className = 'theme-transition-ash';
  canvas.setAttribute('aria-hidden', 'true');
  context.scale(ratio, ratio);

  const palette = [...colors, '#d9c4ac', '#ac9588', '#eae0d6'];
  const rects = Array.from(document.querySelectorAll(visibleContent), (element) => (
    element.getBoundingClientRect()
  )).filter(({ right, bottom, left, top, width: rectWidth, height: rectHeight }) => (
    right > 0 && bottom > 0 && left < width && top < height && rectWidth > 0 && rectHeight > 0
  )).slice(0, 36);

  const count = width < 700 ? 320 : 610;
  const particles = Array.from({ length: rects.length ? count : 0 }, (_, index) => {
    const { left, top, right, bottom } = rects[index % rects.length];
    const originX = Math.max(left, 0);
    const originY = Math.max(top, 0);
    const x = originX + Math.random() * (Math.min(right, width) - originX);
    const y = originY + Math.random() * (Math.min(bottom, height) - originY);
    return {
      x, y,
      start: (0.09 + 0.53 * (1 - x / width)) * duration + Math.random() * 60,
      lifetime: 240 + Math.random() * 250,
      speedX: 35 + Math.random() * 165,
      speedY: -20 - Math.random() * 105,
      size: 0.8 + Math.random() * 3,
      color: palette[index % palette.length],
      curve: (Math.random() - 0.5) * 35,
    };
  });

  let frame = 0;
  let disposed = false;
  return {
    canvas,
    start() {
      if (disposed || frame) return;
      const startTime = performance.now();
      const render = (now) => {
        context.clearRect(0, 0, width, height);
        const elapsed = now - startTime;
        for (const particle of particles) {
          const progress = (elapsed - particle.start) / particle.lifetime;
          if (progress < 0 || progress >= 1) continue;
          const ease = 1 - (1 - progress) ** 2;
          const x = particle.x + ease * particle.speedX;
          const y = particle.y + ease * particle.speedY + Math.sin(progress * 4) * particle.curve;
          const size = particle.size * (1 - progress * 0.7);
          context.globalAlpha = Math.min(progress * 8, 1) * (1 - progress) ** 1.4;
          context.fillStyle = particle.color;
          context.fillRect(x, y, size, size * 0.8);
        }
        context.globalAlpha = 1;
        if (elapsed < duration) frame = requestAnimationFrame(render);
      };
      frame = requestAnimationFrame(render);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      canvas.remove();
    },
  };
}
