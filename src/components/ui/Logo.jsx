/**
 * The SweepCode wordmark. The artwork is white-lettered, which disappears on a
 * light background, so there are two files and CSS (`.logo-for-dark` /
 * `.logo-for-light` in index.css) shows whichever matches the current theme.
 * Only one is ever displayed, so only one is announced to screen readers.
 */
export default function Logo({ className = "h-10 w-auto" }) {
  return (
    <>
      <img
        src="/logo-wordmark.png"
        alt="SweepCode"
        width={442}
        height={120}
        className={`logo-for-dark ${className}`}
      />
      <img
        src="/logo-wordmark-light.png"
        alt="SweepCode"
        width={442}
        height={120}
        loading="lazy"
        className={`logo-for-light ${className}`}
      />
    </>
  );
}
