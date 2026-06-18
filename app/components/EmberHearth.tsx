"use client";
import { useEffect, useRef } from "react";

/**
 * Signature: a living ember/spark field rising from the base of the hero,
 * like coals under a comal/parrilla. Pointer draws heat: embers drift toward
 * the cursor. Pure canvas, capped DPR, paused off-screen, and disabled under
 * prefers-reduced-motion (the CSS .ember-fallback glow shows instead).
 */
type Spark = {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; r: number; hue: number;
};

export default function EmberHearth() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sparks: Spark[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let running = true;
    let raf = 0;

    const COUNT = window.innerWidth < 640 ? 70 : 150;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (): Spark => {
      const max = 90 + Math.random() * 120;
      return {
        x: Math.random() * w,
        y: h + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.5 + Math.random() * 1.5),
        life: 0,
        max,
        r: 0.7 + Math.random() * 2.1,
        hue: 18 + Math.random() * 26, // ember orange -> clay
      };
    };

    for (let i = 0; i < COUNT; i++) {
      const s = spawn();
      s.life = Math.random() * s.max;
      s.y = Math.random() * h;
      sparks.push(s);
    }

    const step = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      // low heat haze
      const grad = ctx.createLinearGradient(0, h, 0, h * 0.45);
      grad.addColorStop(0, "rgba(255,122,26,0.16)");
      grad.addColorStop(0.5, "rgba(181,59,43,0.06)");
      grad.addColorStop(1, "rgba(181,59,43,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h * 0.45, w, h * 0.55);

      ctx.globalCompositeOperation = "lighter";
      for (const s of sparks) {
        s.life++;
        // buoyancy + slight turbulence
        s.vy -= 0.004;
        s.x += s.vx + Math.sin((s.life + s.x) * 0.02) * 0.18;
        s.y += s.vy;

        // pointer heat draw
        if (pointer.active) {
          const dx = pointer.x - s.x;
          const dy = pointer.y - s.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 26000) {
            const f = (1 - d2 / 26000) * 0.05;
            s.vx += dx * f * 0.02;
            s.vy += dy * f * 0.02;
          }
        }

        const t = s.life / s.max;
        if (t >= 1 || s.y < -10) {
          Object.assign(s, spawn());
          continue;
        }
        const alpha = Math.sin(Math.min(t, 1) * Math.PI) * 0.9;
        const r = s.r * (1 - t * 0.35);
        ctx.beginPath();
        ctx.fillStyle = `hsla(${s.hue}, 95%, ${58 - t * 18}%, ${alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${s.hue}, 95%, 55%, ${alpha})`;
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running) { raf = requestAnimationFrame(step); }
        else cancelAnimationFrame(raf);
      },
      { threshold: 0.02 }
    );

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    io.observe(canvas);
    raf = requestAnimationFrame(step);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
