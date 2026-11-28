const fullTurn = Math.PI * 2;
const coral = '255, 148, 126';
const gold = '255, 210, 140';
const orchid = '242, 160, 236';
const mint = '145, 228, 193';
const spectrum = [coral, gold, orchid, mint];
const rings = [
  { radius: 0.39, aspect: 0.46, angle: -0.52, speed: 1.16, color: gold },
  { radius: 0.41, aspect: 0.56, angle: 0.51, speed: -0.91, color: orchid },
  { radius: 0.43, aspect: 0.82, angle: -0.15, speed: 0.63, color: mint },
];

const wavefronts = [
  { color: gold, split: coral, delay: 0, inclination: -0.42, phase: 0 },
  { color: coral, split: orchid, delay: 0.085, inclination: -0.3, phase: 1.4 },
  { color: orchid, split: mint, delay: 0.17, inclination: 0.21, phase: 2.8 },
  { color: mint, split: gold, delay: 0.25, inclination: 0.44, phase: 4.2 },
];

const waveSamples = Array.from({ length: 48 }, (_, index) => {
  const angle = index * fullTurn / 48;
  return { angle, cos: Math.cos(angle), sin: Math.sin(angle) };
});

const stars = Array.from({ length: 42 }, (_, index) => ({
  angle: index * 2.399963,
  radius: 0.16 + Math.sqrt(index / 42) * 0.43,
  phase: index * 1.94,
  size: index % 8 === 0 ? 1.65 : 0.85,
  color: spectrum[index % spectrum.length],
}));

const sparks = Array.from({ length: 24 }, (_, index) => ({
  angle: index * 2.399963,
  speed: 0.43 + (index % 7) * 0.049,
  delay: 0.15 + (index % 5) * 0.033,
  color: spectrum[index % spectrum.length],
}));

function drawStar(context, x, y, size, color, intensity) {
  context.fillStyle = `rgba(${color}, ${intensity})`;
  context.beginPath();
  context.arc(x, y, size, 0, fullTurn);
  context.fill();
}

function drawComet(context, x, y, radius, minor, angle, head, direction, color, charge) {
  const length = (0.38 + charge * 0.34) * direction;
  const segments = 10;

  for (let index = 0; index < segments; index += 1) {
    const progress = index / segments;
    const start = head - length + length * progress;
    const end = start + length / segments + direction * 0.01;
    context.strokeStyle = `rgba(${color}, ${progress * (0.58 + charge * 0.37)})`;
    context.lineWidth = 0.8 + progress * (1.55 + charge);
    context.beginPath();
    context.ellipse(x, y, radius, minor, angle, start, end, direction < 0);
    context.stroke();
  }

  const majorX = Math.cos(head) * radius;
  const minorY = Math.sin(head) * minor;
  const headX = x + majorX * Math.cos(angle) - minorY * Math.sin(angle);
  const headY = y + majorX * Math.sin(angle) + minorY * Math.cos(angle);
  drawStar(context, headX, headY, 4.5 + charge * 2.5, color, 0.18);
  drawStar(context, headX, headY, 2.2 + charge, color, 0.95);
}

function drawWavefront(context, x, y, scale, pulse, pointerX, wavefront) {
  const progress = (pulse - wavefront.delay) / (1 - wavefront.delay);
  if (progress <= 0 || progress >= 1) return;

  const expansion = 1 - (1 - progress) ** 1.7;
  const radius = scale * (0.07 + expansion * 0.67);
  const amplitude = Math.sin(progress * Math.PI) ** 0.7;
  const tilt = wavefront.inclination + pointerX * 0.11;
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);
  const gradient = context.createLinearGradient(x - radius, y - radius * 0.5, x + radius, y + radius * 0.5);
  gradient.addColorStop(0, `rgba(${wavefront.split}, ${amplitude * 0.42})`);
  gradient.addColorStop(0.44, `rgba(${wavefront.color}, ${amplitude * 0.94})`);
  gradient.addColorStop(0.7, `rgba(${wavefront.split}, ${amplitude * 0.83})`);
  gradient.addColorStop(1, `rgba(${wavefront.color}, ${amplitude * 0.29})`);

  const phase = wavefront.phase + progress * 3.2;
  context.beginPath();
  waveSamples.forEach(({ angle, cos, sin }, index) => {
    const ripple = 1 + 0.14 * Math.sin(angle * 3 - phase) + 0.07 * Math.cos(angle * 5 + phase);
    const major = cos * radius * ripple;
    const minor = sin * radius * ripple * 0.63;
    const pointX = x + major * cosTilt - minor * sinTilt;
    const pointY = y + major * sinTilt + minor * cosTilt;

    if (index === 0) context.moveTo(pointX, pointY);
    else context.lineTo(pointX, pointY);
  });
  context.closePath();

  context.strokeStyle = gradient;
  context.lineWidth = 8 * (1 - progress) + 2;
  context.globalAlpha = 0.23;
  context.stroke();
  context.globalAlpha = 1;
  context.lineWidth = 1 + (1 - progress) * 1.5;
  context.stroke();
}

function drawSparks(context, x, y, scale, pulse) {
  for (const spark of sparks) {
    const progress = (pulse - spark.delay) / (1 - spark.delay);
    if (progress <= 0 || progress >= 1) continue;

    const distance = scale * (0.13 + spark.speed * (1 - (1 - progress) ** 2));
    const direction = spark.angle + progress * 0.24;
    const pointX = x + Math.cos(direction) * distance;
    const pointY = y + Math.sin(direction) * distance * 0.74;
    const tail = 5 + 8 * (1 - progress);
    const intensity = Math.sin(progress * Math.PI) * (1 - progress * 0.5);

    context.strokeStyle = `rgba(${spark.color}, ${intensity * 0.54})`;
    context.lineWidth = 1.25 * (1 - progress) + 0.3;
    context.beginPath();
    context.moveTo(pointX - Math.cos(direction) * tail, pointY - Math.sin(direction) * tail * 0.74);
    context.lineTo(pointX, pointY);
    context.stroke();
    drawStar(context, pointX, pointY, 1.5 - progress * 0.7, spark.color, intensity);
  }
}

export function drawOrbit(context, width, height, seconds, pointer, pulse) {
  const scale = Math.min(width, height);
  const x = width * (0.5 + pointer.x * 0.032);
  const y = height * (0.43 + pointer.y * 0.034);
  const charge = Math.max(0, 1 - pulse);
  context.clearRect(0, 0, width, height);

  for (const star of stars) {
    const angle = star.angle + seconds * 0.045;
    const radius = scale * (star.radius + charge * 0.036);
    const light = 0.24 + 0.14 * Math.sin(seconds * 1.7 + star.phase) + charge * 0.3;
    drawStar(context, x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, star.size, star.color, light);
  }

  context.lineCap = 'round';
  rings.forEach((ring, index) => {
    const radius = scale * (ring.radius + charge * 0.025);
    const minor = radius * (ring.aspect + pointer.y * 0.065);
    const incline = ring.angle + pointer.x * 0.26 + 0.08 * Math.sin(seconds * 0.55 + index);
    const head = 1.6 + index * 2.3 + seconds * ring.speed;

    context.strokeStyle = `rgba(${ring.color}, ${0.22 + charge * 0.21})`;
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(x, y, radius, minor, incline, 0, fullTurn);
    context.stroke();
    drawComet(context, x, y, radius, minor, incline, head, Math.sign(ring.speed), ring.color, charge);
  });

  if (charge > 0) {
    wavefronts.forEach((wavefront) => drawWavefront(context, x, y, scale, pulse, pointer.x, wavefront));
    drawSparks(context, x, y, scale, pulse);
  }
}
