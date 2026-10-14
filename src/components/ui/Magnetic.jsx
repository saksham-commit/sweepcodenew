import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "../../lib/motion";

/* Largest pull, in px — a big button would otherwise wander 30px+ at its corner. */
const MAX_PULL = 10;
const clamp = (v) => Math.max(-MAX_PULL, Math.min(MAX_PULL, v));

/**
 * Pulls its child a few pixels toward the cursor and springs back on leave.
 * Wrap a button, not a layout box: the wrapper is `inline-block` by default.
 */
export default function Magnetic({ children, strength = 0.22, className = "inline-block" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  if (reduced) return <div className={className}>{children}</div>;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(clamp((e.clientX - (r.left + r.width / 2)) * strength));
    y.set(clamp((e.clientY - (r.top + r.height / 2)) * strength));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
