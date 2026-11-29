"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

type Bolt = {
  main: Point[];
  branches: Point[][];
};

type Particle = {
  x: number;
  y: number;
  vy: number;
  size: number;
  baseAlpha: number;
};

const PARTICLE_COUNT = 60;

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

function makeBolt(w: number, h: number): Bolt {
  const sx = Math.random() * w;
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

export default function LightningCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 0.15 + Math.random() * 0.4,
        size: 0.5 + Math.random() * 1.5,
        baseAlpha: 0.05 + Math.random() * 0.15,
      });
    }

    let bolt: Bolt | null = null;
    let boltBorn = 0;
    let boltLife = 0;
    let flash = 0;
    let nextStrike = performance.now() + 1500 + Math.random() * 3000;

    const drawPath = (
      pts: Point[],
      alpha: number,
      width: number,
      glow: number,
    ) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = `rgba(200, 210, 255, ${alpha})`;
      ctx.lineWidth = width;
      if (glow > 0) {
        ctx.shadowColor = "rgba(86, 108, 248, 0.8)";
        ctx.shadowBlur = glow;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const now = performance.now();

      ctx.clearRect(0, 0, w, h);

      if (now > nextStrike) {
        bolt = makeBolt(w, h);
        boltBorn = now;
        boltLife = 100 + Math.random() * 200;
        flash = 0.6 + Math.random() * 0.4;
        nextStrike = now + 2500 + Math.random() * 5000;
      }

      if (bolt) {
        const t = (now - boltBorn) / boltLife;
        if (t >= 1) {
          bolt = null;
        } else {
          const flicker = Math.sin(t * Math.PI * 8) > -0.3 ? 1 : 0.2;
          const fade = Math.pow(1 - t, 2);
          const a = fade * flicker;

          drawPath(bolt.main, a, 2, 15 * a);
          drawPath(bolt.main, a * 0.4, 4, 0);
          bolt.branches.forEach((br) => drawPath(br, a * 0.7, 1, 8 * a));
        }
      }

      flash *= 0.92;
      if (flash < 0.01) flash = 0;

      const pAlphaBoost = flash * 0.5;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        p.y += p.vy;
        if (p.y > h) {
          p.y = 0;
          p.x = Math.random() * w;
        }
        const a = p.baseAlpha + pAlphaBoost;
        ctx.fillStyle = `rgba(140, 160, 255, ${a})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    };

    animate();

    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}