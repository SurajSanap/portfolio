import './DoomsdayVisual.css';

const faultLine = [
  [0.58, -0.06], [0.535, 0.13], [0.562, 0.23], [0.493, 0.39],
  [0.519, 0.47], [0.472, 0.59], [0.495, 0.7], [0.43, 0.84],
  [0.455, 0.94], [0.423, 1.06],
];

function addLayer(parent, name) {
  const layer = document.createElement('div');
  layer.className = `doom-scene__${name}`;
  parent.append(layer);
  return layer;
}

function roughen(points, scale, seed) {
  const result = [points[0]];
  for (let index = 1; index < points.length; index += 1) {
    const [x, y] = points[index - 1];
    const [nextX, nextY] = points[index];
    for (let step = 1; step < 5; step += 1) {
      const blend = step / 5;
      const ripple = Math.sin(seed + index * 7.1 + step * 3.6);
      result.push([
        x + (nextX - x) * blend + ripple * scale,
        y + (nextY - y) * blend + ripple * scale * 0.34,
      ]);
    }
    result.push(points[index]);
  }
  return result;
}

function trace(context, points) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
}

function paintBranch(context, start, direction, index, width, height, colors) {
  const [x, y] = start;
  const span = width * (index % 2 === 0 ? 0.24 : 0.33);
  const lift = height * (index % 3 === 0 ? 0.14 : -0.15);
  const middle = [x + direction * span * 0.42, y + lift * 0.35];
  const branch = [
    start,
    middle,
    [x + direction * span * 0.66, y + lift * 0.75],
    [x + direction * span, y + lift],
  ];
  const fork = [middle, [middle[0] + direction * span * 0.14, middle[1] - lift * 0.3]];

  context.strokeStyle = colors[index % 3 === 0 ? 1 : 0];
  context.lineWidth = 1.2;
  context.globalAlpha = 0.56;
  trace(context, roughen(branch, Math.min(width, height) * 0.012, index));
  context.stroke();

  context.globalAlpha = 0.32;
  context.lineWidth = 0.75;
  trace(context, roughen(fork, Math.min(width, height) * 0.006, index + 8));
  context.stroke();
}

function paintFracture(context, width, height, colors) {
  const vertices = faultLine.map(([x, y]) => [x * width, y * height]);
  const path = roughen(vertices, Math.min(width, height) * 0.009, 1);
  const thickness = Math.max(2, Math.min(width, height) * 0.004);
  context.clearRect(0, 0, width, height);
  context.lineJoin = 'round';
  context.lineCap = 'round';

  vertices.slice(1, -1).forEach((point, index) => {
    paintBranch(context, point, index % 2 === 0 ? -1 : 1, index, width, height, colors);
  });

  const glow = context.createLinearGradient(0, 0, width * 0.25, height);
  glow.addColorStop(0, colors[2]);
  glow.addColorStop(0.38, colors[0]);
  glow.addColorStop(0.54, colors[1]);
  glow.addColorStop(0.64, colors[3]);
  glow.addColorStop(1, colors[0]);
  context.strokeStyle = glow;
  context.globalAlpha = 0.25;
  context.lineWidth = thickness * 3.8;
  trace(context, path);
  context.stroke();
  context.lineWidth = thickness;
  context.globalAlpha = 0.94;
  context.stroke();
  context.globalAlpha = 1;
}

function mountFracture(scene, colors) {
  const fracture = addLayer(scene, 'fracture');
  const canvas = document.createElement('canvas');
  let context;
  try {
    if (typeof window.CanvasRenderingContext2D === 'function') context = canvas.getContext('2d');
  } catch {
    // The CSS seam remains visible if a canvas cannot be allocated.
  }
  if (!context) return () => {};

  fracture.append(canvas);
  let pendingResize = 0;
  const repaint = () => {
    pendingResize = 0;
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (width <= 0 || height <= 0) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2_400_000 / (width * height)));
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));

    try {
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      paintFracture(context, width, height, colors);
      fracture.dataset.drawn = '';
    } catch {
      delete fracture.dataset.drawn;
    }
  };
  const resize = () => {
    if (!pendingResize) pendingResize = window.requestAnimationFrame(repaint);
  };

  repaint();
  window.addEventListener('resize', resize, { passive: true });
  return () => {
    window.removeEventListener('resize', resize);
    if (pendingResize) window.cancelAnimationFrame(pendingResize);
    pendingResize = 0;
  };
}

function addDebris(scene) {
  const debris = addLayer(scene, 'debris');
  const count = window.innerWidth < 700 ? 28 : 46;
  for (let index = 0; index < count; index += 1) {
    const fragment = document.createElement('span');
    const height = Math.random();
    const direction = index % 2 === 0 ? -1 : 1;
    const weight = index % 6 === 0 ? 1 : 0.45;
    const style = fragment.style;

    style.setProperty('--fragment-x', `${43 + (1 - height) * 13 + direction * Math.random() * 4}%`);
    style.setProperty('--fragment-y', `${5 + height * 90}%`);
    style.setProperty('--fragment-drift', `${direction * (14 + Math.random() * 51)}vw`);
    style.setProperty('--fragment-fall', `${(Math.random() - 0.28) * (38 + weight * 35)}vh`);
    style.setProperty('--fragment-spin', `${direction * (105 + Math.random() * 260)}deg`);
    style.setProperty('--fragment-size', `${(3 + Math.random() * 14) * weight}px`);
    style.setProperty('--fragment-delay', 0.08 + Math.random() * 0.18);
    style.setProperty('--fragment-color', index % 5 === 0 ? 'var(--doom-warm)' : 'var(--doom-emerald)');
    debris.append(fragment);
  }
}

export function createDoomsdayVisual({ colors, timing }) {
  const scene = document.createElement('div');
  scene.className = 'doom-scene';
  scene.dataset.phase = 'buildup';
  scene.setAttribute('aria-hidden', 'true');
  scene.style.setProperty('--doom-emerald', colors[0]);
  scene.style.setProperty('--doom-mint', colors[1]);
  scene.style.setProperty('--doom-metal', colors[2]);
  scene.style.setProperty('--doom-warm', colors[3]);
  scene.style.setProperty('--doom-buildup', `${timing.buildUp}ms`);
  scene.style.setProperty('--doom-impact', `${timing.impact}ms`);
  scene.style.setProperty('--doom-aftermath', `${timing.aftermath}ms`);

  addLayer(scene, 'veil');
  addLayer(scene, 'mesh');
  addLayer(scene, 'occlusion');
  addLayer(scene, 'armor-left');
  addLayer(scene, 'armor-right');
  const releaseFracture = mountFracture(scene, colors);
  addLayer(scene, 'pressure');
  addDebris(scene);
  document.body.append(scene);

  return {
    impact() { scene.dataset.phase = 'impact'; },
    aftermath() { scene.dataset.phase = 'aftermath'; },
    dispose() {
      releaseFracture();
      scene.remove();
    },
  };
}
