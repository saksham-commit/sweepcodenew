/**
 * Turns the word SWEEPCODE into a fixed set of target points. The intro's
 * galaxy particles condense into these points, and the hero background keeps
 * drawing the very same points — so both must be given identical results.
 * That's why nothing here is random: the shuffle uses a seeded generator, and
 * the points depend only on the page width. Their y values are relative to the
 * lettering's own centre; `placements()` says where that centre goes.
 */

const FONT = '"Manrope", ui-sans-serif, system-ui, sans-serif';
const WORD = "SWEEPCODE";

/* Drawn size/opacity of a particle once it has become hero background. The
   intro eases down to exactly these values so the hand-off is seamless. */
export const HERO_ALPHA = 0.72;
export const HERO_SIZE = 1.9;

/* Half the particles come from the lime galaxy, half from the white one. */
export const isLime = (i, n) => i < n >> 1;

export const LIME = [198, 251, 50];
export const ICE = [226, 235, 255];

/* The web font has to be in before sampling, or the letters get measured in
   the fallback face and the text shifts when Manrope arrives. */
export async function ensureFont() {
  if (!document.fonts?.load) return;

  try {
    await Promise.race([
      document.fonts.load(`800 120px ${FONT}`),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);
  } catch {
    /* fall back to the system face */
  }
}

/* What the lettering has to fit: the page width, the viewport (where the intro
   draws it) and the hero (where it ends up). The hero leaves an empty slot in
   its middle, between the headline and the buttons, marked `data-hero-word`;
   the lettering is centred on that slot. */
export function measureLayout() {
  const W = document.documentElement.clientWidth;
  const viewH = window.innerHeight;
  const hero = document.querySelector("[data-hero]");
  const slot = document.querySelector("[data-hero-word]");
  const heroH = Math.max(viewH, hero ? hero.offsetHeight : viewH);

  /* offsetTop is measured from the hero itself (it's the slot's offset parent),
     which is also the canvas' coordinate origin. */
  const slotCy = slot ? slot.offsetTop + slot.offsetHeight / 2 : heroH / 2;

  return { W, viewH, heroH, slotCy, compact: W < 760 };
}

/* Where the lettering's vertical centre goes. As the hero's background it sits
   in the hero's slot. During the intro it forms in that very spot whenever the
   spot is on screen, so the loader simply turns into the background with no
   travel at all (`dy` is 0). Only if the slot is far down a short screen does
   it form higher up and glide the rest of the way. */
export function placements({ viewH, slotCy }) {
  const loaderCy = Math.min(slotCy, viewH * 0.78);

  return { loaderCy, heroCy: slotCy, dy: slotCy - loaderCy };
}

function mulberry32(seed) {
  let a = seed >>> 0;

  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildTargets({ W, compact }) {
  const lines = compact ? ["SWEEP", "CODE"] : [WORD];
  const maxCount = compact ? 2200 : 4800;

  const measure = document.createElement("canvas").getContext("2d");
  const probe = 100;
  measure.font = `800 ${probe}px ${FONT}`;

  /* Size the type so the widest line fills most of the width. */
  const widest = Math.max(...lines.map((line) => measure.measureText(line).width));
  const size = Math.min((probe * W * (compact ? 0.78 : 0.82)) / widest, compact ? 120 : 260);

  measure.font = `800 ${size}px ${FONT}`;
  const ascent = measure.measureText("H").actualBoundingBoxAscent || size * 0.72;
  const gap = size * 1.08;
  const block = ascent + (lines.length - 1) * gap;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = Math.ceil(block + size * 0.5);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  ctx.font = `800 ${size}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff";

  const mid = canvas.height / 2;
  const top = mid - ((lines.length - 1) * gap) / 2 + ascent / 2;
  lines.forEach((line, i) => ctx.fillText(line, W / 2, top + i * gap));

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const lit = (x, y) => data[((y | 0) * canvas.width + (x | 0)) * 4 + 3] > 140;

  /* Evenly spaced dots read as letters far better than a random scatter.
     Find the tightest grid that stays under the particle budget. */
  const sample = (step) => {
    const xs = [];
    const ys = [];

    for (let y = step / 2; y < canvas.height; y += step) {
      for (let x = step / 2; x < canvas.width; x += step) {
        if (lit(x, y)) {
          xs.push(x);
          ys.push(y - mid); // relative to the lettering's own centre
        }
      }
    }

    return { xs, ys };
  };

  let points = sample(3);
  for (let step = 3.25; points.xs.length > maxCount && step <= 16; step += 0.25) {
    points = sample(step);
  }

  /* Seeded shuffle: particle i is always sent to the same letter point, and
     which galaxy it came from is then scattered through the lettering. */
  const n = points.xs.length;
  const order = Array.from({ length: n }, (_, i) => i);
  const rand = mulberry32(0x5eec0de);

  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const xs = new Float32Array(n);
  const ys = new Float32Array(n);
  order.forEach((from, i) => {
    xs[i] = points.xs[from];
    ys[i] = points.ys[from];
  });

  return { n, xs, ys, half: block / 2 };
}
