"use client";

import {
  createParticles,
  drawBoltPath,
  drawStormSky,
  makeBolt,
  type Bolt,
  type Particle,
} from "@/lib/lightningBolt";
import { useEffect, useRef } from "react";

function isDarkTheme() {
  return document.documentElement.classList.contains("dark");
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

    const fitCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fitCanvas();

    let rain: Particle[] = createParticles(w, h);
    let bolt: Bolt | null = null;
    let boltBorn = 0;
    let boltLife = 0;
    let flash = 0;
    let nextStrike = performance.now() + 1200 + Math.random() * 2500;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce), (hover: none)",
    ).matches;
    const pointer = { x: 0, y: 0 };
    let lookX = 0;
    let lastFrame = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const project =
        event.target instanceof Element
          ? event.target.closest(".project-entry")
          : null;
      if (!project) {
        pointer.x = 0;
        pointer.y = 0;
        return;
      }
      const rect = project.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const now = performance.now();
      const dark = isDarkTheme();
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const ease = 1 - Math.exp(-3 * dt);
      lookX += (pointer.x - lookX) * ease;

      if (now > nextStrike) {
        const strikeX = w * (0.5 + lookX * 0.42);
        bolt = makeBolt(w, h, strikeX);
        boltBorn = now;
        boltLife = 120 + Math.random() * 180;
        flash = 0.85;
        nextStrike = now + 2200 + Math.random() * 3800;
      }

      ctx.clearRect(0, 0, w, h);
      drawStormSky(ctx, w, h, flash, dark);

      if (bolt) {
        const t = (now - boltBorn) / boltLife;
        if (t >= 1) {
          bolt = null;
        } else {
          const flicker = Math.sin(t * Math.PI * 8) > -0.3 ? 1 : 0.25;
          const fade = Math.pow(1 - t, 2);
          const a = fade * flicker;
          drawBoltPath(ctx, bolt.main, a, 2, 16 * a, dark);
          drawBoltPath(ctx, bolt.main, a * 0.4, 4, 0, dark);
          bolt.branches.forEach((br) => drawBoltPath(ctx, br, a * 0.7, 1, 8 * a, dark));
        }
      }

      flash *= 0.94;
      if (flash < 0.01) flash = 0;

      for (let i = 0; i < rain.length; i++) {
        const drop = rain[i];
        drop.y += drop.vy * 3.2;
        if (drop.y > h) {
          drop.y = 0;
          drop.x = Math.random() * w;
        }
        const alpha = drop.baseAlpha * 0.45 + flash * 0.12;
        ctx.fillStyle = dark
          ? `rgba(0, 255, 65, ${alpha})`
          : `rgba(190, 205, 255, ${alpha})`;
        ctx.fillRect(drop.x, drop.y, 1, drop.size + 2);
      }
    };

    animate();

    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      fitCanvas();
      rain = createParticles(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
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
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
