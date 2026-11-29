"use client";
import { useEffect, useRef } from "react";

type Dot = {
  hx: number; // home position (0-1 of the hero box)
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
  a: number;
  phase: number;
};

const NAVY = "11, 31, 58";
const GOLD = "201, 162, 39";
const MIST = "160, 182, 214"; // light slate for dark backgrounds

/**
 * Decorative particle field behind the homepage hero: navy and gold dots that drift
 * around a home position and move out of the way of the pointer. A white gradient
 * scrim (CSS) keeps the headline readable. Pauses off screen and in background tabs;
 * draws a single still frame when the visitor prefers reduced motion.
 */
export default function HeroParticles({ tone = "light" }: { tone?: "light" | "dark" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const host = canvas.parentElement as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    const pointer = { x: -1, y: -1, active: false };

    const build = () => {
      // Density scales with area; most dots sit on the right, away from the copy.
      const narrow = w < 760;
      const count = Math.round(Math.min(260, Math.max(90, (w * h) / (narrow ? 5200 : 4200))));
      dots = Array.from({ length: count }, () => {
        const bias = Math.pow(Math.random(), 0.6); // pushes dots toward the right/bottom
        // Dark tone: centred copy, so dots spread across the whole field.
        const hx = tone === "dark" || narrow ? Math.random() : 0.32 + bias * 0.68;
        const hy = tone === "dark" ? Math.random() : narrow ? 0.42 + bias * 0.58 : Math.random();
        return {
          hx,
          hy,
          x: hx,
          y: hy,
          vx: 0,
          vy: 0,
          r: 1.2 + Math.pow(Math.random(), 2.2) * 6.5,
          gold: Math.random() < 0.22,
          a: tone === "dark" ? 0.12 + Math.random() * 0.4 : 0.18 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (!reduce) {
          // Slow orbit around home, plus a spring back after the pointer pushes it.
          const drift = t * 0.00025 + d.phase;
          const tx = d.hx + Math.cos(drift) * 0.012;
          const ty = d.hy + Math.sin(drift * 1.3) * 0.016;
          d.vx += (tx - d.x) * 0.012;
          d.vy += (ty - d.y) * 0.012;
          if (pointer.active) {
            const dx = (d.x - pointer.x) * w;
            const dy = (d.y - pointer.y) * h;
            const dist = Math.hypot(dx, dy);
            const radius = 130;
            if (dist < radius && dist > 0.01) {
              const force = (1 - dist / radius) * 0.9;
              d.vx += (dx / dist) * force / w * 6;
              d.vy += (dy / dist) * force / h * 6;
            }
          }
          d.vx *= 0.9;
          d.vy *= 0.9;
          d.x += d.vx;
          d.y += d.vy;
        }
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.gold ? GOLD : tone === "dark" ? MIST : NAVY}, ${d.a})`;
        ctx.fill();
      }
    };

    let frame = 0;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!reduce && !frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    // Listen on the whole hero so the dots react even under the text and scrim.
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tone]);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}
