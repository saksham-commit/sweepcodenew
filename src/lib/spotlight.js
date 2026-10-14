/**
 * Props for a card that should glow under the cursor (paired with the
 * `.spotlight` class in index.css). It writes the pointer position straight to
 * CSS variables, so tracking never triggers a React render.
 *
 *   <Link {...spotlight} className="spotlight ..." />
 */
export const spotlight = {
  onMouseMove(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
};
