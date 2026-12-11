export type Point = { x: number; y: number };

export type Bolt = {
  main: Point[];
  branches: Point[][];
};


function subdivide(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displace: number,
  min: number,
): Point[] {
  if (displace < min) return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
  const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
  const my = (y1 + y2) / 2 + (Math.random() - 0.5) * displace * 0.35;
  const l = subdivide(x1, y1, mx, my, displace * 0.52, min);
  const r = subdivide(mx, my, x2, y2, displace * 0.52, min);
  return [...l, ...r.slice(1)];
}


export function makeBolt(w: number, h: number, originX?: number): Bolt {
  const sx =
    originX === undefined
      ? Math.random() * w
      : Math.min(w, Math.max(0, originX + (Math.random() - 0.5) * w * 0.22));
  const ex = sx + (Math.random() - 0.5) * w * 0.4;
  const main = subdivide(sx, -10, ex, h + 10, w * 0.18, 4);
  const branches: Point[][] = [];
  const bc = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < bc; i++) {
    const idx = Math.floor(Math.random() * (main.length - 3)) + 1;
    const p = main[idx];
    const dir = Math.random() > 0.5 ? 1 : -1;
    const len = 40 + Math.random() * 100;
    const bx = p.x + dir * len * (0.5 + Math.random() * 0.5);
    const by = p.y + len * 0.6;
    branches.push(subdivide(p.x, p.y, bx, by, len * 0.4, 5));
  }
  return { main, branches };
}

export type Particle = {
  x: number;
  y: number;
  vy: number;
  size: number;
  baseAlpha: number;
};

export const PARTICLE_COUNT = 50;


export function createParticles(w: number, h: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: 0.15 + Math.random() * 0.4,
      size: 0.5 + Math.random() * 1.5,
      baseAlpha: 0.04 + Math.random() * 0.12,
    });
  }
  return particles;
}


export function drawBoltPath(
  ctx: CanvasRenderingContext2D,
  pts: Point[],
  alpha: number,
  width: number,
  glow: number,
  isDark: boolean,
) {
  if (pts.length < 2 || alpha < 0.01) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  if (isDark) {
    ctx.strokeStyle = `rgba(180, 255, 200, ${alpha})`;
    ctx.shadowColor = "rgba(0, 255, 65, 0.85)";
  } else {
    ctx.strokeStyle = `rgba(200, 210, 255, ${alpha})`;
    ctx.shadowColor = "rgba(86, 108, 248, 0.8)";
  }
  ctx.lineWidth = width;
  if (glow > 0) ctx.shadowBlur = glow;
  ctx.stroke();
  ctx.shadowBlur = 0;
}


export function drawStormSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  flash: number,
  isDark: boolean,
) {
  if (flash < 0.2) return;
  const rgb = isDark ? "0, 255, 65" : "186, 206, 255";
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
  sky.addColorStop(0, `rgba(${rgb}, ${flash * 0.2})`);
  sky.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h * 0.62);
}
