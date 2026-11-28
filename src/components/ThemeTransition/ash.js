let cachedMask;

// Keep this in step with mask-size in snapVisual.css.
const maskScale = 2.6;

function ashEdge(y) {
  return 0.5
    + Math.sin(y * 29 + 0.4) * 0.021
    + Math.sin(y * 63 - 1.1) * 0.018
    + Math.sin(y * 131) * 0.013
    + (y - 0.5) * 0.014;
}

export function crumbleProgress(x, y, masked) {
  if (masked) return (maskScale * ashEdge(y) - x) / (maskScale - 1);
  return 0.1 + 0.82 * (1 - x) + (ashEdge(y) - 0.5) * 0.6;
}

function grainAt(x, y) {
  const hash = Math.imul(x + 719, 0x45d9f3b) ^ Math.imul(y + 413, 0x119de1f3);
  return ((hash ^ (hash >>> 16)) >>> 0) / 0x100000000;
}

export function createAshMask() {
  if (cachedMask) return cachedMask;
  if (typeof window.CanvasRenderingContext2D !== 'function') return null;

  try {
    const canvas = document.createElement('canvas');
    const width = 720;
    const height = 240;
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) return null;

    const pixels = context.createImageData(width, height);
    for (let y = 0; y < height; y += 1) {
      const center = ashEdge(y / height) * width;
      const left = Math.max(0, Math.floor(center - 24));
      const right = Math.min(width, Math.ceil(center + 24));
      for (let x = 0; x < width; x += 1) {
        if (x >= right) break;
        const alpha = (y * width + x) * 4 + 3;
        if (x < left) {
          pixels.data[alpha] = 255;
        } else {
          const cluster = grainAt(Math.floor(x / 6), Math.floor(y / 4));
          const grit = grainAt(x, y);
          const threshold = center + (cluster - 0.5) * 36 + (grit - 0.5) * 12;
          pixels.data[alpha] = x < threshold ? 255 : 0;
        }
      }
    }
    context.putImageData(pixels, 0, 0);
    cachedMask = `url("${canvas.toDataURL()}")`;
    return cachedMask;
  } catch {
    return null;
  }
}
