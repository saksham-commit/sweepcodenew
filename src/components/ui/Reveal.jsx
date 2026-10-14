import { motion } from "framer-motion";
import { EASE, useReducedMotion } from "../../lib/motion";

/**
 * Scroll-triggered fade-up. Deliberately small — a short rise and a fade, so
 * content settles into place without drawing attention to the animation.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  as = "div",
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  if (reduced) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
