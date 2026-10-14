import { HERO_ALPHA, HERO_SIZE, LIME, ICE, isLime } from "../../lib/particleText";

/* Timeline, in seconds from the start of the intro. */
export const T = {
  fadeIn: 0.55, // galaxies fade up out of the dark
  path: 2.6, // the two galaxy centres spiral into each other
  form0: 2.1, // the first particles start heading for the letters
  formDur: 1.5, // how long one particle takes to be pulled in
  formSpread: 0.7, // start times are spread across this window
  transform: 4.9, // text is formed → it becomes the hero background
  end: 6.7, // loader fully gone
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
const easeInOut = (x) => {
  const t = clamp(x, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};

/* Spring pulling a particle onto its letter point, critically damped. */
const K = 26;
const D = 2 * Math.sqrt(K);
const SUBSTEP = 1 / 120;

/* Alpha is quantised into this many levels so each galaxy can be drawn as a
   handful of batched paths instead of thousands of individual fills. */
const LEVELS = 16;

function glow(ctx, cx, cy, r, rgb, alpha) {
  if (alpha < 0.004) return;

  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`);
  g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);

  ctx.globalAlpha = 1;
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
}

/**
 * Two spiral galaxies, then SWEEPCODE.
 *
 * The galaxy centres follow a scripted inward spiral. Each star is simulated in
 * the frame of its own galaxy: it feels that galaxy's gravity plus the *tidal*
 * pull of the other one (the other galaxy's field at the star, minus its field
 * at this galaxy's centre) — which is exactly what stretches disks into tails
 * and bridges in a real encounter, while keeping each disk a coherent spiral as
 * it travels. After `form0` every particle leaves that picture for a spring
 * that drags it onto its own point of the lettering. Once the word is formed it
 * glides down (`dy`) to the spot it will occupy in the hero.
 */
export function createSim(tg, { W, cy, dy }, viewH) {
  const n = tg.n;
  const cx = W / 2;

  /* World position/velocity (used for drawing and for the letter spring) and
     position/velocity relative to the star's own galaxy (used until it's
     pulled in). */
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const vx = new Float32Array(n);
  const vy = new Float32Array(n);
  const rx = new Float32Array(n);
  const ry = new Float32Array(n);
  const rvx = new Float32Array(n);
  const rvy = new Float32Array(n);
  const free = new Uint8Array(n); // 1 once the star has switched to world dynamics

  const ramp = new Float32Array(n); // 0 = still a star, 1 = settled in the lettering
  const bright = new Float32Array(n);
  const sz = new Float32Array(n);
  const delay = new Float32Array(n);
  const phase = new Float32Array(n);

  const Rg = clamp(Math.min(W, viewH) * 0.27, 80, 260);
  const GM = 1.05e7 * (Rg / 240) ** 3;
  const eps2 = (Rg * 0.25) ** 2;
  const TIDAL = 1.6; // exaggerated a little: the encounter is short

  /* Centres start well inside the screen edges and spiral into the middle. */
  const r0 = W * 0.8;
  const sweep = 1.1 * Math.PI;
  const theta0 = -0.4;

  function centers(t) {
    const u = clamp(t / T.path, 0, 1);
    const dist = Math.max(r0 * (1 - u) ** 1.15, Rg * 0.02);
    const th = theta0 + sweep * u;
    const ex = (Math.cos(th) * dist) / 2;
    const ey = (Math.sin(th) * dist * 0.55) / 2;

    return [cx + ex, cy + ey, cx - ex, cy - ey];
  }

  /* Seed the disks: two logarithmic spiral arms, every star on a circular
     orbit about its own centre. */
  const start = centers(0);
  const gal = new Uint8Array(n);

  for (let i = 0; i < n; i++) {
    const g = isLime(i, n) ? 0 : 1;
    gal[i] = g;

    const r = Rg * Math.random() ** 1.5;
    const arm = Math.random() < 0.5 ? 0 : 1;
    const along = r / Rg;
    const scatter = (Math.random() + Math.random() - 1) * (0.28 + 0.6 * along);
    const phi = arm * Math.PI + 3.4 * along + scatter;

    const px = Math.cos(phi) * r;
    const py = Math.sin(phi) * r;
    const rr = Math.max(Math.hypot(px, py), 1);

    const circular = Math.sqrt((GM * rr * rr) / (rr * rr + eps2) ** 1.5);
    const speed = circular * (1 + (Math.random() - 0.5) * 0.06);

    rx[i] = px;
    ry[i] = py;
    rvx[i] = (-py / rr) * speed;
    rvy[i] = (px / rr) * speed;

    x[i] = start[g * 2] + px;
    y[i] = start[g * 2 + 1] + py;

    bright[i] = Math.exp(-r / (Rg * 0.45));
    sz[i] = (0.9 + Math.random() * 0.8) * (1 + 0.7 * bright[i]);
    delay[i] = Math.random() * T.formSpread;
    phase[i] = Math.random() * Math.PI * 2;
  }

  function integrate(time, h) {
    const c = centers(time);
    const p = centers(time - h);
    const cvx = [(c[0] - p[0]) / h, (c[2] - p[2]) / h];
    const cvy = [(c[1] - p[1]) / h, (c[3] - p[3]) / h];

    /* The other galaxy's pull at a point. */
    const pull = (ox, oy, fx, fy) => {
      const dx = ox - fx;
      const dy = oy - fy;
      const d2 = dx * dx + dy * dy + eps2;
      const k = GM / (d2 * Math.sqrt(d2));
      return [dx * k, dy * k];
    };

    for (let i = 0; i < n; i++) {
      const g = gal[i];
      const r = smooth((time - T.form0 - delay[i]) / T.formDur);
      ramp[i] = r;

      if (r <= 0) {
        /* Still a star: own gravity + the other galaxy's tidal field. */
        const d2 = rx[i] * rx[i] + ry[i] * ry[i] + eps2;
        const k = GM / (d2 * Math.sqrt(d2));
        let ax = -rx[i] * k;
        let ay = -ry[i] * k;

        const mine = [c[g * 2], c[g * 2 + 1]];
        const other = [c[(1 - g) * 2], c[(1 - g) * 2 + 1]];
        const atStar = pull(other[0], other[1], mine[0] + rx[i], mine[1] + ry[i]);
        const atCentre = pull(other[0], other[1], mine[0], mine[1]);

        ax += TIDAL * (atStar[0] - atCentre[0]);
        ay += TIDAL * (atStar[1] - atCentre[1]);

        rvx[i] += ax * h;
        rvy[i] += ay * h;
        rx[i] += rvx[i] * h;
        ry[i] += rvy[i] * h;

        x[i] = mine[0] + rx[i];
        y[i] = mine[1] + ry[i];
        vx[i] = rvx[i] + cvx[g];
        vy[i] = rvy[i] + cvy[g];
        continue;
      }

      /* Being pulled into the lettering: world-frame spring, with the last of
         the centres' gravity fading out. */
      if (!free[i]) free[i] = 1;

      let gax = 0;
      let gay = 0;

      if (r < 1) {
        for (let m = 0; m < 2; m++) {
          const dx = c[m * 2] - x[i];
          const dy = c[m * 2 + 1] - y[i];
          const d2 = dx * dx + dy * dy + eps2;
          const k = GM / (d2 * Math.sqrt(d2));
          gax += dx * k;
          gay += dy * k;
        }

        gax *= 1 - r;
        gay *= 1 - r;
      }

      vx[i] += (gax + (tg.xs[i] - x[i]) * K * r) * h;
      vy[i] += (gay + (tg.ys[i] - y[i]) * K * r) * h;

      const damp = Math.max(0, 1 - D * r * h);
      vx[i] *= damp;
      vy[i] *= damp;

      x[i] += vx[i] * h;
      y[i] += vy[i] * h;
    }
  }

  /* `t` is the clock at the end of this frame, `dt` how long the frame took. */
  function step(t, dt) {
    const m = Math.max(1, Math.round(dt / SUBSTEP));
    const h = dt / m;

    for (let s = 1; s <= m; s++) integrate(t - dt + s * h, h);
  }

  /* `tt` is seconds since the text became background (negative before that). */
  function draw(ctx, t, tt) {
    ctx.clearRect(0, 0, W, viewH);
    ctx.globalCompositeOperation = "lighter";

    const fade = smooth(t / T.fadeIn);
    const formed = clamp((t - T.form0) / (T.formDur + T.formSpread), 0, 1);

    if (formed < 1) {
      const c = centers(t);
      const g = fade * (1 - formed) * 0.16;
      glow(ctx, c[0], c[1], Rg * 0.55, LIME, g);
      glow(ctx, c[2], c[3], Rg * 0.55, ICE, g * 0.9);
    }

    const transforming = tt >= 0;
    const dim = transforming ? 1 - (1 - HERO_ALPHA / 0.95) * smooth(tt / 0.9) : 1;
    const flash = transforming ? 1 + 0.9 * Math.max(0, 1 - tt / 0.28) : 1;
    const glide = transforming ? dy * easeInOut(tt / 1.2) : 0;
    const shockR = transforming ? tt * 1350 : -1;
    const shockAmp = transforming ? 46 * (1 - clamp(tt / 1.35, 0, 1)) : 0;
    const sheen = ((t * 0.22) % 1.5) * W - 0.25 * W;
    const sheenW = W * 0.07;

    for (let g = 0; g < 2; g++) {
      const rgb = g === 0 ? LIME : ICE;
      const from = g === 0 ? 0 : n >> 1;
      const to = g === 0 ? n >> 1 : n;

      const levels = Array.from({ length: LEVELS }, () => new Path2D());
      const used = new Uint8Array(LEVELS);
      const streaks = new Path2D();

      for (let i = from; i < to; i++) {
        const r = ramp[i];
        let px = x[i];
        let py = y[i];

        if (px < -30 || px > W + 30 || py < -30 || py > viewH + 30) continue;

        let a = (0.22 + 0.78 * bright[i]) * (1 - r) + 0.95 * r;

        if (r > 0.85) {
          const d = (px - sheen) / sheenW;
          if (d > -3 && d < 3) a += 0.5 * Math.exp(-d * d) * ((r - 0.85) / 0.15);
        }

        a *= fade * dim * flash;
        const s = sz[i] * (1 - r) + HERO_SIZE * r;

        if (shockAmp > 0) {
          const ox = px - cx;
          const oy = py - cy;
          const d = Math.hypot(ox, oy) || 1;
          const k = shockAmp * Math.exp(-(((d - shockR) / 140) ** 2));
          px += (ox / d) * k;
          py += (oy / d) * k;
        } else if (r > 0.99) {
          px += Math.sin(t * 1.7 + phase[i]) * 0.5;
          py += Math.cos(t * 1.3 + phase[i]) * 0.5;
        }

        py += glide; // the whole word travels down to its place in the hero

        const level = clamp(Math.floor(a * LEVELS), 0, LEVELS - 1);
        levels[level].rect(px - s / 2, py - s / 2, s, s);
        used[level] = 1;

        /* Fast movers leave a short streak behind them — the tidal tails. */
        const sp = Math.hypot(vx[i], vy[i]);
        if (r < 0.6 && sp > 60) {
          const len = Math.min(0.03, 26 / sp);
          streaks.moveTo(px, py);
          streaks.lineTo(px - vx[i] * len, py - vy[i] * len);
        }
      }

      ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
      for (let l = 0; l < LEVELS; l++) {
        if (!used[l]) continue;
        ctx.globalAlpha = (l + 0.5) / LEVELS;
        ctx.fill(levels[l]);
      }

      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.28 * fade;
      ctx.stroke(streaks);
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  return { step, draw };
}
