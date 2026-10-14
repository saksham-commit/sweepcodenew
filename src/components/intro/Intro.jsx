import { useCallback, useEffect, useRef } from "react";
import { setIntroStatus, useIntro } from "../../lib/intro";
import { lockScroll } from "../../lib/scroll";
import {
  ensureFont,
  measureLayout,
  buildTargets,
  placements,
} from "../../lib/particleText";
import { createSim, T } from "./galaxySim";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smooth = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * The opening sequence: two galaxies collide, merge, and their stars condense
 * into the word SWEEPCODE — which then dims into the hero's background while
 * the header and hero copy come in. See lib/intro.js for when it plays.
 */
export default function Intro() {
  const { status } = useIntro();
  return status === "done" ? null : <IntroStage />;
}

function IntroStage() {
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const canvasRef = useRef(null);
  const barRef = useRef(null);

  /* `elapsed` is the intro's own clock (it only advances while frames run, so
     a throttled background tab doesn't skip the show); `skipAt` pulls the
     hand-over to the hero forward to "now". */
  const clock = useRef({ elapsed: 0, skipAt: null, running: false });

  const skip = useCallback(() => {
    const c = clock.current;

    if (!c.running) {
      setIntroStatus("done");
    } else if (c.skipAt === null && c.elapsed < T.transform) {
      c.skipAt = c.elapsed;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const canvas = canvasRef.current;
    const bar = barRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      setIntroStatus("done");
      return;
    }

    /* The loader owns the screen: freeze the page behind it. */
    const unlockScroll = lockScroll();

    const W = document.documentElement.clientWidth;
    const viewH = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let cancelled = false;
    const c = clock.current;

    (async () => {
      try {
        await ensureFont();
        if (cancelled) return;

        /* The lettering forms mid-screen, then glides down to its spot in the hero. */
        const layout = measureLayout();
        const targets = buildTargets(layout);
        const place = placements(layout, targets);
        const sim = createSim(
          {
            n: targets.n,
            xs: targets.xs,
            ys: Float32Array.from(targets.ys, (v) => v + place.loaderCy),
          },
          { W: layout.W, cy: place.loaderCy, dy: place.dy },
          viewH,
        );

        c.running = true;
        const began = performance.now();
        let last = began;

        const tick = (now) => {
          const dt = Math.min((now - last) / 1000, 1 / 20);
          last = now;
          c.elapsed += dt;

          /* On a very slow device the intro's own clock runs behind real time.
             Never make anyone sit through that: past 9 s, hand over to the hero. */
          if (c.skipAt === null && c.elapsed < T.transform && now - began > 9000) {
            c.skipAt = c.elapsed;
          }

          const t = c.elapsed;
          const tt = t - (c.skipAt ?? T.transform); // time since text → background

          sim.step(t, dt);
          sim.draw(ctx, t, tt);
          bar.style.transform = `scaleX(${clamp(t / T.transform, 0, 1)})`;

          if (tt >= 0) {
            setIntroStatus("revealing");

            /* Dark backdrop dissolves first. The particles stay until they have
               glided down to their place in the hero (1.2 s), then cross-fade
               with the hero's own copy of them beneath. */
            backdrop.style.opacity = String(1 - smooth(tt / 1.1));
            canvas.style.opacity = String(1 - smooth((tt - 1.15) / 0.5));
            if (tt > 0.3) root.style.pointerEvents = "none";
          }

          if (tt >= T.end - T.transform) {
            setIntroStatus("done");
            return;
          }

          raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
      } catch {
        /* never leave a visitor stuck behind a loader */
        setIntroStatus("done");
      }
    })();

    const onKey = (e) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [skip]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading SweepCode"
      className="fixed inset-0 z-300 overflow-hidden"
    >
      <div ref={backdropRef} className="absolute inset-0 bg-[#04060a]" />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="w-40 sm:w-56">
          <p className="font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">
            Loading
          </p>
          <div className="mt-2 h-px w-full bg-white/15">
            <div
              ref={barRef}
              className="h-full origin-left bg-brand"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={skip}
          className="rounded-full border border-white/20 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase transition-colors hover:border-brand hover:text-brand"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
