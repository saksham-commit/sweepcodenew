import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../lib/theme";

/**
 * Dark / light switch. Moon on the left, sun on the right, and a lime knob
 * that slides under whichever is active. Colours come from the semantic
 * tokens, so it suits both the dark and the light header.
 */
export default function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useTheme();
  const light = theme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      onClick={toggle}
      className={`relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-hairline bg-heading/5 p-1 transition-colors hover:border-heading/40 ${className}`}
    >
      {/* Knob */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-7 w-7 rounded-full bg-brand shadow-[0_4px_12px_-4px_rgb(198_251_50/0.8)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          light ? "translate-x-[30px]" : "translate-x-0"
        }`}
      />

      <span className="relative z-10 grid h-7 w-7 place-items-center" aria-hidden="true">
        <Moon
          size={15}
          strokeWidth={2.2}
          className={`transition-colors duration-300 ${light ? "text-subtle" : "text-night"}`}
        />
      </span>

      <span
        className="relative z-10 ml-auto grid h-7 w-7 place-items-center"
        aria-hidden="true"
      >
        <Sun
          size={15}
          strokeWidth={2.2}
          className={`transition-colors duration-300 ${light ? "text-night" : "text-subtle"}`}
        />
      </span>
    </button>
  );
}
