import { useEffect, useRef } from "react";
import { hero, profile } from "../data.js";
import { prefersReducedMotion } from "../hooks.js";
import { ArrowDown, Mail } from "./Icons.jsx";

/** Drifting "data points" that link up when close; the cursor highlights nearby points. */
function DataField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let w, h, dpr, points, raf;
    const mouse = { x: -9999, y: -9999 };

    const color = (name) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 14000));
      points = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
      }));
    };

    const draw = () => {
      const dot = color("--field-dot");
      const accent = color("--accent");
      ctx.clearRect(0, 0, w, h);
      const link = 120;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.globalAlpha = (1 - d / link) * 0.35;
            ctx.strokeStyle = dot;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of points) {
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const near = dm < 150;
        if (near) {
          ctx.globalAlpha = (1 - dm / 150) * 0.6;
          ctx.strokeStyle = accent;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.globalAlpha = near ? 1 : 0.7;
        ctx.fillStyle = near ? accent : dot;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? p.r + 1 : p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = () => {
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduced) draw();
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
      if (reduced) draw();
    };
    const onResize = () => {
      setup();
      draw();
    };
    // Redraw when the theme changes so colors update.
    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    setup();
    if (reduced) draw();
    else raf = requestAnimationFrame(step);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__field" aria-hidden="true" />;
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <DataField />
      <div className="hero__inner">
        <h1 className="hero__title fade-up is-visible">{hero.greeting}</h1>
        <p className="hero__intro fade-up is-visible">{hero.intro}</p>
        <div className="hero__cta fade-up is-visible">
          <a className="btn" href={`mailto:${profile.email}`}>
            <Mail width={20} height={20} /> Say hi
          </a>
          <a className="btn btn--ghost" href="#projects">
            See my work
          </a>
        </div>
      </div>
      <a className="hero__scroll" href="#skills" aria-label="Scroll to skills">
        <ArrowDown />
      </a>
    </section>
  );
}
