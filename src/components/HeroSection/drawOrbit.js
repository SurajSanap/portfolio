const fullTurn = Math.PI * 2;
const mint = '112, 246, 207';
const iris = '162, 169, 255';
const rings = [
  { radius: 0.39, aspect: 0.46, angle: -0.52, speed: 1.16, color: mint },
  { radius: 0.41, aspect: 0.56, angle: 0.51, speed: -0.91, color: iris },
  { radius: 0.43, aspect: 0.82, angle: -0.15, speed: 0.63, color: iris },
];

const stars = Array.from({ length: 42 }, (_, index) => ({
  angle: index * 2.399963,
  radius: 0.16 + Math.sqrt(index / 42) * 0.43,
  phase: index * 1.94,
  size: index % 8 === 0 ? 1.65 : 0.85,
  color: index % 3 === 0 ? mint : iris,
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
    const radius = scale * (0.06 + (1 - charge ** 2) * 0.66);
    context.strokeStyle = `rgba(${mint}, ${charge ** 1.5 * 0.66})`;
    context.lineWidth = 1 + charge * 2;
    context.beginPath();
    context.ellipse(x, y, radius, radius * 0.68, -0.51 + pointer.x * 0.2, 0, fullTurn);
    context.stroke();

    context.strokeStyle = `rgba(${iris}, ${charge ** 2 * 0.4})`;
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(x, y, radius * 0.83, radius * 0.72, 0.46 + pointer.x * 0.2, 0, fullTurn);
    context.stroke();
  }
}
