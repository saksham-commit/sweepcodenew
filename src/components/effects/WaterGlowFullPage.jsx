import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../lib/theme";
import { useIntro } from "../../lib/intro";
import { useReducedMotion } from "../../lib/motion";

/* Lime light on the dark theme; on the light theme the glow is a deeper green
   and the ripples are drawn as shade, because white highlights would vanish. */
const PALETTES = {
  dark: { glow: [198, 251, 50], glowA: 0.2, ripple: [228, 255, 160], rippleA: 0.5, side: 1 },
  light: { glow: [112, 172, 0], glowA: 0.24, ripple: [40, 62, 0], rippleA: 0.28, side: -1 },
};

const pack = ([r, g, b]) => (b << 16) | (g << 8) | r;

const STEPS = 2; // wave steps per 60 Hz tick — sets how fast rings travel
const DAMP = 0.9925; // per step; rings fade out in a few seconds
const GLOW_RADIUS = 170; // CSS px
const CORE_RADIUS = 30;
const QUIET_AFTER = 7000; // ms without a disturbance before the water is still

const INTERACTIVE = "a,button,input,textarea,select,summary,label,[role='switch'],[role='button']";

/**
 * BACKUP — the original full-page version of the cursor water effect, kept
 * as a working component. The site now uses the shorter "tail" version in
 * WaterGlow.jsx; to bring this one back, import it in App.jsx instead:
 *   import WaterGlow from "./components/effects/WaterGlowFullPage";
 *
 * A soft lime glow that trails the cursor and behaves like light on water.
 * Moving the pointer drags a wake through a small wave simulation, clicking
 * drops a stone, and the glow flickers and brightens as the ripples pass
 * through it.
 *
 * The simulation runs on a coarse grid (about 55k cells whatever the screen
 * size). The canvas is that small and simply stretched over the viewport, so
 * the browser's own smoothing gives the soft edges — and the cost stays low.
 * It sleeps when nothing is moving, and doesn't exist at all on touch screens
 * or for visitors who ask for reduced motion.
 */
export default function WaterGlowFullPage() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const { ready } = useIntro();
  const reduced = useReducedMotion();

  /* No cursor, no cursor effect. */
  const [hasCursor] = useState(
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );

  const readyRef = useRef(ready);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pal = PALETTES[theme];
    const glowRGB = pack(pal.glow);
    const rippleRGB = pack(pal.ripple);

    let cols = 0;
    let rows = 0;
    let cellX = 1;
    let cellY = 1;
    let cur;
    let prev;
    let img;
    let px;

    let raf = 0;
    let running = false;
    let last = 0;
    let acc = 0;
    let lastDrop = -1e9;
    let wasRippling = false;
    let resizeTimer = 0;

    const ptr = { x: 0, y: 0, inside: false, seen: false };
    const glow = { x: 0, y: 0, k: 0, r: 1 };
    let radiusTarget = 1;
    let pulse = 0;

    function build() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cell = Math.max(5, Math.sqrt((w * h) / 55000));

      cols = Math.max(8, Math.round(w / cell));
      rows = Math.max(8, Math.round(h / cell));
      cellX = w / cols;
      cellY = h / rows;

      canvas.width = cols;
      canvas.height = rows;
      cur = new Float32Array(cols * rows);
      prev = new Float32Array(cols * rows);
      img = ctx.createImageData(cols, rows);
      px = new Uint32Array(img.data.buffer);
    }

    /* A round dip in the surface — the water rushes in and rings spread out. */
    function drop(x, y, radius, amp) {
      const cx = x / cellX;
      const cy = y / cellY;
      const r2 = radius * radius;

      const x0 = Math.max(1, Math.floor(cx - radius));
      const x1 = Math.min(cols - 2, Math.ceil(cx + radius));
      const y0 = Math.max(1, Math.floor(cy - radius));
      const y1 = Math.min(rows - 2, Math.ceil(cy + radius));

      for (let yy = y0; yy <= y1; yy++) {
        for (let xx = x0; xx <= x1; xx++) {
          const d2 = (xx - cx) ** 2 + (yy - cy) ** 2;
          if (d2 >= r2) continue;
          const t = 1 - d2 / r2;
          cur[yy * cols + xx] -= amp * t * t;
        }
      }
    }

    function step() {
      const w = cols;
      for (let y = 1; y < rows - 1; y++) {
        for (let i = y * w + 1, end = i + w - 2; i < end; i++) {
          prev[i] = ((cur[i - 1] + cur[i + 1] + cur[i - w] + cur[i + w]) * 0.5 - prev[i]) * DAMP;
        }
      }
      const t = cur;
      cur = prev;
      prev = t;
    }

    function paint(rippling) {
      px.fill(0);

      const R = GLOW_RADIUS * glow.r * (1 + pulse * 0.45);
      const R2 = R * R;
      const C2 = CORE_RADIUS * CORE_RADIUS * (1 + pulse);
      const glowOn = glow.k > 0.004;
      const gain = pal.glowA * glow.k * (1 + pulse * 0.9);

      /* Only cells inside the glow's reach need the glow maths. */
      const gx0 = glowOn ? Math.max(0, Math.floor((glow.x - R) / cellX)) : 1;
      const gx1 = glowOn ? Math.min(cols - 1, Math.ceil((glow.x + R) / cellX)) : 0;
      const gy0 = glowOn ? Math.max(0, Math.floor((glow.y - R) / cellY)) : 1;
      const gy1 = glowOn ? Math.min(rows - 1, Math.ceil((glow.y + R) / cellY)) : 0;

      const w = cols;
      const side = pal.side;
      const rippleMax = pal.rippleA;

      /* Ripple shading needs a neighbour on every side; the glow can reach the
         rim, so it gets the full grid and the rim just skips the ripples. */
      for (let y = 0; y < rows; y++) {
        const rowGlow = y >= gy0 && y <= gy1;
        if (!rowGlow && !(rippling && y > 0 && y < rows - 1)) continue;

        const dy = (y + 0.5) * cellY - glow.y;

        for (let x = 0; x < cols; x++) {
          const i = y * w + x;
          const inner = rippling && x > 0 && y > 0 && x < cols - 1 && y < rows - 1;

          let aR = 0;
          if (inner) {
            /* Light from the top-left: slopes facing it catch the light. */
            const lit = (cur[i + 1] - cur[i - 1] + (cur[i + w] - cur[i - w])) * 0.3536 * side;
            const h = cur[i];
            aR = (lit > 0 ? lit * 0.034 : 0) + (h < 0 ? -h : h) * 0.0045;
            if (aR > rippleMax) aR = rippleMax;
          }

          let aG = 0;
          if (rowGlow && x >= gx0 && x <= gx1) {
            const dx = (x + 0.5) * cellX - glow.x;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              const t = 1 - d2 / R2;
              let g = t * t * 0.8;
              if (d2 < C2) {
                const c = 1 - d2 / C2;
                g += c * c * 0.55;
              }
              /* Passing ripples brighten and dim the light, like caustics. */
              if (inner) {
                const k = 1 - cur[i] * 0.03;
                g *= k < 0.4 ? 0.4 : k > 1.9 ? 1.9 : k;
              }
              aG = g * gain;
              if (aG > 0.5) aG = 0.5;
            }
          }

          if (aR < 0.004 && aG < 0.004) continue;

          if (aG < 0.004) {
            px[i] = ((aR * 255) << 24) | rippleRGB;
          } else if (aR < 0.004) {
            px[i] = ((aG * 255) << 24) | glowRGB;
          } else {
            /* ripple over glow */
            const a = aR + aG * (1 - aR);
            const wr = aR / a;
            const r = (rippleRGB & 255) * wr + (glowRGB & 255) * (1 - wr);
            const g = ((rippleRGB >> 8) & 255) * wr + ((glowRGB >> 8) & 255) * (1 - wr);
            const b = ((rippleRGB >> 16) & 255) * wr + ((glowRGB >> 16) & 255) * (1 - wr);
            px[i] = ((a * 255) << 24) | (b << 16) | (g << 8) | r;
          }
        }
      }

      ctx.putImageData(img, 0, 0);
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const target = ptr.inside ? 1 : 0;
      const follow = 1 - Math.exp(-dt * 12);

      glow.x += (ptr.x - glow.x) * follow;
      glow.y += (ptr.y - glow.y) * follow;
      glow.k += (target - glow.k) * (1 - Math.exp(-dt * (ptr.inside ? 8 : 4)));
      glow.r += (radiusTarget - glow.r) * (1 - Math.exp(-dt * 9));
      pulse *= Math.exp(-dt * 3.5);

      const rippling = now - lastDrop < QUIET_AFTER;

      if (rippling) {
        acc = Math.min(acc + dt, 0.1);
        while (acc >= 1 / 60) {
          for (let s = 0; s < STEPS; s++) step();
          acc -= 1 / 60;
        }
      } else if (wasRippling) {
        cur.fill(0);
        prev.fill(0);
        acc = 0;
      }
      wasRippling = rippling;

      paint(rippling);

      const settled =
        !rippling &&
        Math.abs(glow.x - ptr.x) < 0.4 &&
        Math.abs(glow.y - ptr.y) < 0.4 &&
        Math.abs(glow.k - target) < 0.006 &&
        Math.abs(glow.r - radiusTarget) < 0.004 &&
        pulse < 0.01;

      if (settled) {
        if (target === 0) glow.k = 0;
        sleep();
      }
    }

    function wake() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function sleep() {
      running = false;
      cancelAnimationFrame(raf);
    }

    const onMove = (e) => {
      if (e.pointerType === "touch" || !readyRef.current) return;

      const x = e.clientX;
      const y = e.clientY;

      if (!ptr.seen) {
        /* First sighting: start the glow here instead of sweeping in from 0,0. */
        glow.x = x;
        glow.y = y;
        ptr.seen = true;
      } else if (ptr.inside) {
        const dist = Math.hypot(x - ptr.x, y - ptr.y);

        /* Faster strokes push harder; the stroke is stamped along its length so
           a quick flick leaves a continuous wake rather than a row of dots. */
        if (dist > 0.5 && dist < 600) {
          const n = Math.max(1, Math.ceil(dist / (cellX * 1.2)));
          const amp = (Math.min(dist, 48) / 48) * 22;
          for (let s = 1; s <= n; s++) {
            const f = s / n;
            drop(ptr.x + (x - ptr.x) * f, ptr.y + (y - ptr.y) * f, 2.3, amp / n ** 0.5);
          }
          lastDrop = performance.now();
        }
      } else {
        glow.x = x;
        glow.y = y;
      }

      ptr.x = x;
      ptr.y = y;
      ptr.inside = true;
      radiusTarget = e.target instanceof Element && e.target.closest(INTERACTIVE) ? 1.35 : 1;
      wake();
    };

    const onDown = (e) => {
      if (e.pointerType === "touch" || e.button !== 0 || !readyRef.current) return;
      drop(e.clientX, e.clientY, 3.4, 80);
      lastDrop = performance.now();
      pulse = 1;
      wake();
    };

    const onLeave = () => {
      ptr.inside = false;
      wake();
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        wasRippling = false;
        lastDrop = -1e9;
        if (glow.k > 0.004) wake();
      }, 150);
    };

    build();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      sleep();
      clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, reduced]);

  if (reduced || !hasCursor) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-90 h-full w-full"
    />
  );
}
