import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "../../lib/icons";
import { useIntro } from "../../lib/intro";
import { EASE } from "../../lib/motion";
import { WHATSAPP_URL } from "../../lib/contact";

/**
 * A floating "chat on WhatsApp" pill, bottom right. It is just a link to
 * wa.me with a pre-written first message. On phones it is the green icon alone;
 * from `sm` up it shows its label too. It steps out of the way once the footer
 * is on screen — the footer has the same link, and its own back-to-top button
 * sits in the same corner.
 */
export default function WhatsAppButton() {
  const { ready } = useIntro();
  const [waited, setWaited] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => setWaited(true), 1200);
    return () => clearTimeout(id);
  }, [ready]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {waited && !footerInView && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="tone-light group fixed right-4 bottom-4 z-95 flex items-center gap-2.5 rounded-full border border-heading/15 bg-canvas/90 p-1.5 text-sm font-bold text-heading shadow-[0_14px_44px_-14px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#25d366]/60 sm:right-5 sm:bottom-5 sm:pr-5"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
            <WhatsAppIcon size={22} />
          </span>
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
