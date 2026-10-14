import { useEffect, useRef } from "react";
import { useTheme } from "../../lib/theme";
import { useIntro } from "../../lib/intro";
import { useReducedMotion } from "../../lib/motion";
import {
  ensureFont,
  measureLayout,
  buildTargets,
  placements,
  HERO_ALPHA,
  HERO_SIZE,
} from "../../lib/particleText";

/* Lime + ice on the dark theme; deep olive + ink on the light one, where
   light particles would vanish. Both stay quiet — they sit behind the copy. */
const PALETTES = {
  dark: { a: [198, 251, 50], b: [226, 235, 255], alpha: HERO_ALPHA, boost: 0.28 },
  light: { a: [86, 111, 0], b: [13, 19, 32], alpha: 0.5, boost: 0.3 },
};

const REPEL_RADIUS = 120;

/**
 * The word SWEEPCODE in particles, in the middle of the hero. These are the
 * same points the intro's galaxies condense into, so after the intro it simply
 * carries on from where the loader left off. Particles idle with a slow drift,
 * a soft sheen sweeps across the lettering, and the cursor pushes them aside.
 */
export default function HeroParticles() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const { status, ready } = useIntro();
  const reduced = useReducedMotion();

  /* Read from inside the animation loop, so changes here never rebuild it. */
  const readyRef = useRef(ready);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = PALETTES[theme];
    const colour = (rgb) => `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;

    let raf = 0;
    let cancelled = false;
    let visible = true;
    let resizeTimer = 0;

    let tg = null;
    let W = 0;
    let H = 0;
    let px;
    let py;
    let pvx;
    let pvy;
    let phase;
    const mouse = { x: -9999, y: -9999 };

    function build() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.round(rect.width);
      H = Math.round(rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      /* Centred on the hero's empty slot between the headline and the buttons. */
      const layout = measureLayout();
      const raw = buildTargets(layout);
      const { heroCy } = placements(layout, raw);
      const next = {
        n: raw.n,
        xs: raw.xs,
        ys: Float32Array.from(raw.ys, (v) => v + heroCy),
      };

      /* A resize keeps the particles where they are and lets them drift to
         their new points; only a different count starts them afresh. */
      if (!tg || tg.n !== next.n) {
        px = Float32Array.from(next.xs);
        py = Float32Array.from(next.ys);
        pvx = new Float32Array(next.n);
        pvy = new Float32Array(next.n);
        phase = Float32Array.from({ length: next.n }, () => Math.random() * Math.PI * 2);
      }

      tg = next;
    }

    function paint(t, still) {
      ctx.clearRect(0, 0, W, H);

      const n = tg.n;
      const sheen = ((t * 0.22) % 1.5) * W - 0.25 * W;
      const sheenW = W * 0.07;

      /* First half of the indices is the lime galaxy, second half the white one —
         the same split the intro uses (isLime in particleText.js). */
      for (let g = 0; g < 2; g++) {
        ctx.fillStyle = colour(g === 0 ? pal.a : pal.b);

        for (let i = g === 0 ? 0 : n >> 1, end = g === 0 ? n >> 1 : n; i < end; i++) {
          const x = still ? tg.xs[i] : px[i];
          const y = still ? tg.ys[i] : py[i];

          let a = pal.alpha;
          if (!still) {
            const d = (x - sheen) / sheenW;
            if (d > -3 && d < 3) a += pal.boost * Math.exp(-d * d);
          }

          ctx.globalAlpha = a > 1 ? 1 : a;
          ctx.fillRect(x - HERO_SIZE / 2, y - HERO_SIZE / 2, HERO_SIZE, HERO_SIZE);
        }
      }

      ctx.globalAlpha = 1;
    }

    let last = performance.now();

    function frame(now) {
      raf = requestAnimationFrame(frame);

      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      if (!visible || !readyRef.current) return;

      const t = now / 1000;
      const f = dt * 60; // normalise to a 60 fps frame so 120 Hz screens match
      const damp = 0.86 ** f;
      const R2 = REPEL_RADIUS * REPEL_RADIUS;

      for (let i = 0; i < tg.n; i++) {
        /* Home point drifts a pixel or so, so the lettering is never frozen. */
        const hx = tg.xs[i] + Math.sin(t * 0.9 + phase[i]) * 1.1;
        const hy = tg.ys[i] + Math.cos(t * 1.1 + phase[i] * 1.3) * 1.1;

        pvx[i] += (hx - px[i]) * 0.06 * f;
        pvy[i] += (hy - py[i]) * 0.06 * f;

        const dx = px[i] - mouse.x;
        const dy = py[i] - mouse.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / REPEL_RADIUS) ** 2 * 2.4 * f;
          pvx[i] += (dx / d) * push;
          pvy[i] += (dy / d) * push;
        }

        pvx[i] *= damp;
        pvy[i] *= damp;
        px[i] += pvx[i];
        py[i] += pvy[i];
      }

      paint(t, false);
    }

    const onPointer = (e) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (!tg) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        if (reduced) paint(0, true);
      }, 150);
    });
    ro.observe(canvas);

    ensureFont().then(() => {
      if (cancelled) return;

      build();

      if (reduced) {
        paint(0, true);
      } else {
        window.addEventListener("pointermove", onPointer, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        raf = requestAnimationFrame(frame);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, reduced]);

  /* While the intro hands over, the loader's own copy of these particles is
     still gliding down to this spot — so wait until it has arrived before
     fading this one in, or the word would show twice. With no intro to wait
     for, it simply appears. */
  const fade =
    status === "revealing" ? "duration-500 delay-[1150ms]" : "duration-500";

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity ${fade} ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
