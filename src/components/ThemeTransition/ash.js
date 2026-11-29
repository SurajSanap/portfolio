let cachedMask;

// Keep this in step with mask-size in snapVisual.css.
const maskScale = 2.4;
const maskWidth = 720;
const maskHeight = 240;

function edgeColumn(row) {
  const y = row / maskHeight;
  const wave = 0.5
    + Math.sin(y * 29 + 0.4) * 0.021
    + Math.sin(y * 63 - 1.1) * 0.018
    + Math.sin(y * 131) * 0.009;
  return wave * maskWidth + (grainAt(0, Math.floor(row / 5)) - 0.5) * 9;
}

export function crumbleProgress(x, y, masked) {
  const edge = edgeColumn(Math.floor(y * maskHeight)) / maskWidth;
  if (masked) return (maskScale * edge - x) / (maskScale - 1);
  return 0.07 + 0.86 * (1 - x) + (edge - 0.5) * 0.6;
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
    canvas.width = maskWidth;
    canvas.height = maskHeight;
    const context = canvas.getContext('2d');
    if (!context) return null;

    const pixels = context.createImageData(maskWidth, maskHeight);
    for (let y = 0; y < maskHeight; y += 1) {
      const center = edgeColumn(y);
      const left = Math.floor(center - 23);
      const right = Math.ceil(center + 23);
      for (let x = 0; x < right; x += 1) {
        const alpha = (y * maskWidth + x) * 4 + 3;
        if (x < left) {
          pixels.data[alpha] = 255;
        } else {
          const cluster = grainAt(Math.floor(x / 9), Math.floor(y / 7));
          const grit = grainAt(x, y);
          const threshold = center + (cluster - 0.5) * 34 + (grit - 0.5) * 10;
          pixels.data[alpha] = Math.round(Math.max(0, Math.min(1, (threshold - x) * 0.8 + 0.5)) * 255);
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
