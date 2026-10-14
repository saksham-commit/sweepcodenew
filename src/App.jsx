import { MotionConfig } from "framer-motion";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Intro from "./components/intro/Intro";
import WaterGlow from "./components/effects/WaterGlow";
import CookieNotice from "./components/ui/CookieNotice";
import WhatsAppButton from "./components/ui/WhatsAppButton";
import AppRoutes from "./routes/AppRoutes";
import { useSmoothScroll } from "./lib/scroll";

export default function App() {
  useSmoothScroll();

  return (
    /* `user` makes every framer-motion animation honour the OS-level
       "reduce motion" setting: transforms and layout animations are skipped,
       gentle opacity fades are kept. */
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-page text-copy antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-night"
        >
          Skip to content
        </a>

        <Intro />
        <WaterGlow />
        <Header />

        <main id="main">
          <AppRoutes />
        </main>

        <Footer />

        <WhatsAppButton />
        <CookieNotice />
      </div>
    </MotionConfig>
  );
}
