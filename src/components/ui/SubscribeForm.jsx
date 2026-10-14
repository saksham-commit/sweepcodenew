import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck } from "lucide-react";
import { NEWSLETTER_ENDPOINT } from "../../content/site";

/**
 * Email sign-up as a single oval: the field and its button share one pill, and
 * the whole pill lights up when the field is focused. After a successful
 * sign-up it becomes a confirmation in the same shape.
 *
 * It POSTs to NEWSLETTER_ENDPOINT (content/site.js). With no endpoint set it
 * just acknowledges on screen.
 */
export default function SubscribeForm({ className = "" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const onSubmit = async (e) => {
    e.preventDefault();

    const address = email.trim();
    if (!address || status === "sending") return;

    setStatus("sending");

    try {
      if (NEWSLETTER_ENDPOINT) {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email: address }),
        });
        if (!res.ok) throw new Error(`Sign-up failed (${res.status})`);
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className={className}>
        <p
          role="status"
          className="flex min-h-[3.75rem] items-center gap-3 rounded-full border border-accent/40 bg-accent-soft py-2 pr-6 pl-3 text-[0.9375rem] font-bold text-heading"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-night">
            <CircleCheck size={20} strokeWidth={2.2} />
          </span>
          You&rsquo;re on the list — thank you.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={className}>
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>

      <div className="flex items-center gap-2 rounded-full border border-hairline bg-field p-1.5 transition focus-within:border-accent focus-within:ring-4 focus-within:ring-brand/30">
        <input
          id="footer-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby="footer-email-note"
          className="h-11 w-0 min-w-0 flex-1 bg-transparent px-4 text-[0.9375rem] text-heading outline-none"
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-night transition-all duration-200 hover:bg-brand-400 active:translate-y-px disabled:pointer-events-none disabled:opacity-60"
        >
          {status === "sending" ? "Subscribing…" : "Subscribe"}
          {status !== "sending" && <ArrowRight size={16} className="hidden sm:block" />}
        </button>
      </div>

      <p
        id="footer-email-note"
        aria-live="polite"
        className={`mt-3 pl-5 text-xs ${status === "error" ? "text-red-500" : "text-subtle"}`}
      >
        {status === "error"
          ? "That didn’t go through — please try again in a moment."
          : (
            <>
              New articles and the odd project update. No spam.{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-accent">
                Privacy
              </Link>
            </>
          )}
      </p>
    </form>
  );
}
