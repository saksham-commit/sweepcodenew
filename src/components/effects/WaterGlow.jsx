import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../lib/theme";
import { useIntro } from "../../lib/intro";
import { useReducedMotion } from "../../lib/motion";

/* Lime light on the dark theme. On the light theme the glow is a deeper green
   and the rings are drawn as shade, because white highlights would vanish. */
const PALETTES = {
  dark: { glow: [198, 251, 50], glowA: 1, ring: "228,255,160", hi: "255,255,255", ringA: 0.55 },
  light: { glow: [112, 172, 0], glowA: 1.25, ring: "44,70,0", hi: null, ringA: 0.42 },
};

const TAIL_LENGTH = 150; // px behind the cursor
const TAIL_LIFE = 700; // ms — a stationary cursor draws its tail back in
const POINT_GAP = 3; // px between samples along the path
const RING_EVERY = 26; // px of travel per ripple
const RING_LIFE = 900; // ms
const MAX_RINGS = 16;

const INTERACTIVE = "a,button,input,textarea,select,summary,label,[role='switch'],[role='button']";

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function makeSprite([r, g, b]) {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const c = s.getContext("2d");
  const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.35, `rgba(${r},${g},${b},0.42)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  c.fillStyle = grad;
  c.fillRect(0, 0, 64, 64);
  return s;
}

/**
 * A small glow on the cursor that drags a short, tapering wake behind it —
 * the way a fingertip pulls through water. The wake is the last stretch of the
 * pointer's path drawn as soft light that thins out toward its end, and as you
 * move you leave expanding ripples along it that spread and fade. Click and a
 * few larger rings roll outward.
 *
 * It is drawn from sprites on a plain 2D canvas and sleeps whenever nothing is
 * moving. It doesn't exist on touch screens, or for visitors who ask for
 * reduced motion. (The earlier full-page water simulation is kept in
 * WaterGlowFullPage.jsx.)
 */
export default function WaterGlow() {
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
    const sprite = makeSprite(pal.glow);

    let W = 0;
    let H = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    let resizeTimer = 0;

    const ptr = { x: 0, y: 0, inside: false, seen: false };
    /* Where the last tail sample was dropped, and when the pointer last moved. */
    const mark = { x: 0, y: 0, t: 0 };

    let trail = []; // { x, y, t }
    let rings = []; // { x, y, t0, max, life }
    let ringGap = 0;
    let speed = 0; // px/s, smoothed
    const head = { k: 0, r: 1 };
    let radiusTarget = 1;
    let pulse = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addRing(x, y, max, life = RING_LIFE, delay = 0) {
      if (rings.length >= MAX_RINGS) rings.shift();
      rings.push({ x, y, t0: performance.now() + delay, max, life });
    }

    function drawRings(now) {
      ctx.lineCap = "round";

      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        const age = now - ring.t0;
        if (age > ring.life) {
          rings.splice(i, 1);
          continue;
        }
        if (age < 0) continue;

        const k = age / ring.life;
        const fade = (1 - k) ** 1.7;
        const R = 4 + (ring.max - 4) * (1 - (1 - k) ** 2.2);
        const lw = 0.7 + 1.5 * (1 - k);

        /* Two crests, the second following a little behind the first. */
        for (let w = 0; w < 2; w++) {
          const r = w === 0 ? R : R * 0.62;
          const a = pal.ringA * fade * (w === 0 ? 1 : 0.5);

          ctx.strokeStyle = `rgba(${pal.ring},${a})`;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, r, 0, Math.PI * 2);
          ctx.stroke();

          /* The side facing the light catches a brighter edge. */
          if (pal.hi && w === 0) {
            ctx.strokeStyle = `rgba(${pal.hi},${a * 0.8})`;
            ctx.lineWidth = lw * 1.5;
            ctx.beginPath();
            ctx.arc(ring.x, ring.y, r, 3.35, 4.55);
            ctx.stroke();
          }
        }
      }
    }

    function drawTail(now) {
      const n = trail.length;
      if (!n) return;

      /* Arc length from each sample to the head, so the tail has a fixed
         length however fast the pointer went. */
      let hx = ptr.x;
      let hy = ptr.y;
      let dist = 0;
      let first = 0;

      const along = new Float32Array(n);
      for (let i = n - 1; i >= 0; i--) {
        dist += Math.hypot(trail[i].x - hx, trail[i].y - hy);
        hx = trail[i].x;
        hy = trail[i].y;
        along[i] = dist;
      }
      while (first < n && along[first] > TAIL_LENGTH) first++;
      if (first > 0) trail = trail.slice(first);

      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        const u = clamp01(1 - along[i + first] / TAIL_LENGTH);
        const life = clamp01(1 - (now - p.t) / TAIL_LIFE);
        const r = 4 + 20 * u ** 1.15;

        ctx.globalAlpha = Math.min(0.5, 0.22 * pal.glowA * u ** 1.05 * life ** 0.6);
        ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
      }
    }

    function drawHead() {
      if (head.k < 0.004) return;

      const r = 34 * head.r * (1 + pulse * 0.6);
      ctx.globalAlpha = Math.min(0.9, 0.32 * pal.glowA * head.k * (1 + pulse));
      ctx.drawImage(sprite, ptr.x - r, ptr.y - r, r * 2, r * 2);

      const c = 13 * (1 + pulse * 0.5);
      ctx.globalAlpha = Math.min(0.9, 0.34 * pal.glowA * head.k);
      ctx.drawImage(sprite, ptr.x - c, ptr.y - c, c * 2, c * 2);
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const target = ptr.inside ? 1 : 0;
      head.k += (target - head.k) * (1 - Math.exp(-dt * (ptr.inside ? 10 : 6)));
      head.r += (radiusTarget - head.r) * (1 - Math.exp(-dt * 9));
      pulse *= Math.exp(-dt * 3.5);
      speed *= Math.exp(-dt * 4);

      while (trail.length && now - trail[0].t > TAIL_LIFE) trail.shift();

      ctx.clearRect(0, 0, W, H);
      drawRings(now);
      drawTail(now);
      drawHead();
      ctx.globalAlpha = 1;

      const busy =
        trail.length > 0 ||
        rings.length > 0 ||
        pulse > 0.01 ||
        Math.abs(head.k - target) > 0.006 ||
        Math.abs(head.r - radiusTarget) > 0.004;

      if (!busy) {
        if (target === 0) head.k = 0;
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

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;

      if (!ptr.seen || !ptr.inside) {
        /* Entering (or the first sighting): no tail from wherever it was. */
        trail = [];
        mark.x = x;
        mark.y = y;
        mark.t = now;
        ptr.seen = true;
      } else {
        const dist = Math.hypot(x - mark.x, y - mark.y);

        if (dist > 500) {
          trail = []; // a jump, not a stroke
          mark.x = x;
          mark.y = y;
        } else if (dist >= POINT_GAP) {
          const n = Math.max(1, Math.round(dist / POINT_GAP));
          for (let s = 1; s <= n; s++) {
            const f = s / n;
            trail.push({ x: mark.x + (x - mark.x) * f, y: mark.y + (y - mark.y) * f, t: now });
          }

          speed = Math.max(speed * 0.5, (dist / Math.max(now - mark.t, 8)) * 1000);
          ringGap += dist;
          while (ringGap >= RING_EVERY) {
            ringGap -= RING_EVERY;
            /* Quicker strokes make wider ripples. */
            addRing(x, y, 20 + clamp01(speed / 1600) * 26);
          }

          mark.x = x;
          mark.y = y;
          mark.t = now;
        }
      }

      ptr.x = x;
      ptr.y = y;
      ptr.inside = true;
      radiusTarget = e.target instanceof Element && e.target.closest(INTERACTIVE) ? 1.4 : 1;
      wake();
    };

    const onDown = (e) => {
      if (e.pointerType === "touch" || e.button !== 0 || !readyRef.current) return;

      /* A stone dropped in: three rings, one after another. */
      for (let i = 0; i < 3; i++) addRing(e.clientX, e.clientY, 84 - i * 14, 1100, i * 110);
      pulse = 1;
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.inside = true;
      wake();
    };

    const onLeave = () => {
      ptr.inside = false;
      wake();
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        if (running || head.k > 0.004) wake();
      }, 150);
    };

    resize();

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
  }, [theme, reduced, hasCursor]);

  if (reduced || !hasCursor) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-90 h-full w-full"
    />
  );
}
