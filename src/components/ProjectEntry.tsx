"use client";

import { Link } from "waku";
import { PointerEvent, useEffect, useRef } from "react";
import { Project } from "@/types";

const MAX_YAW = 5.5;
const MAX_PITCH = 3.5;
const MAX_SHIFT_X = 6;
const MAX_SHIFT_Y = 4;
const MAX_DEPTH_Z = 22;
const MAX_SCALE = 0.022;
const EASE_RATE = 2.1;

interface Props {
  project: Project;
  index: number;
}

export default function ProjectEntry({ project, index }: Props) {
  const date = new Date(project.date);
  const formatted = date
    .toLocaleDateString("en-US", { month: "short", year: "numeric" })
    .toLowerCase();

  const staggerClass = index <= 8 ? `stagger-${index}` : "";
  const motionRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0, d: 0 });
  const look = useRef({ x: 0, y: 0, d: 0 });
  const frame = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce), (hover: none)",
    ).matches;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const ease = 1 - Math.exp(-EASE_RATE * dt);
    const current = look.current;
    const next = target.current;
    current.x += (next.x - current.x) * ease;
    current.y += (next.y - current.y) * ease;
    current.d += (next.d - current.d) * ease;

    const settled =
      next.x === 0 &&
      next.y === 0 &&
      next.d === 0 &&
      Math.abs(current.x) < 0.002 &&
      Math.abs(current.y) < 0.002 &&
      Math.abs(current.d) < 0.002;

    const motion = motionRef.current;
    if (motion) {
      if (settled) {
        current.x = 0;
        current.y = 0;
        current.d = 0;
        motion.style.transform = "";
        motion.style.boxShadow = "";
        motion.style.setProperty("--depth", "0");
      } else {
        const depth = current.d;
        const scale = 1 + depth * MAX_SCALE;
        motion.style.setProperty("--depth", depth.toFixed(3));
        motion.style.transform =
          `translate3d(${(
            current.x * MAX_SHIFT_X
          ).toFixed(2)}px, ${(-current.y * MAX_SHIFT_Y).toFixed(2)}px, ${(
            depth * MAX_DEPTH_Z
          ).toFixed(2)}px) ` +
          `rotateX(${(current.y * MAX_PITCH).toFixed(3)}deg) ` +
          `rotateY(${(current.x * MAX_YAW).toFixed(3)}deg) ` +
          `scale(${scale.toFixed(4)})`;
        const shadowX = (-current.x * 8 - depth * 3).toFixed(1);
        const shadowY = (current.y * 5 + depth * 10).toFixed(1);
        const spread = (8 + depth * 14).toFixed(0);
        motion.style.boxShadow = `${shadowX}px ${shadowY}px ${spread}px color-mix(in srgb, var(--holo) ${(10 + depth * 16).toFixed(0)}%, transparent)`;
      }
    }

    if (settled) {
      frame.current = 0;
      return;
    }
    frame.current = requestAnimationFrame(tick);
  };

  const startMotion = () => {
    if (reduced.current || frame.current) return;
    last.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  };

  const onPointerEnter = () => {
    if (reduced.current) return;
    target.current.d = 1;
    startMotion();
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    target.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    target.current.y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
    target.current.d = 1;
    startMotion();
  };

  const onPointerLeave = () => {
    target.current.x = 0;
    target.current.y = 0;
    target.current.d = 0;
    startMotion();
  };

  return (
    <Link to={`/project/${project.id}`} className="project-entry-link">
      <article
        className={`project-entry fade-in ${staggerClass}`}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div className="project-entry-motion" ref={motionRef}>
          <span className="project-entry-plane" aria-hidden />
          <span className="project-date">{formatted}</span>
          <div className="project-body">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
