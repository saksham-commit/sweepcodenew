import { Suspense, lazy, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EASE, useReducedMotion } from "../lib/motion";
import { scrollToElement, scrollToTop } from "../lib/scroll";
import PageMeta from "../components/layout/PageMeta";

import Home from "../pages/Home";

/* Inner routes are split out so the home page doesn't carry their code. The
   loaders are kept in one place so they can also be warmed up after first
   paint — otherwise the first visit to each page would flash a spinner between
   the exit and enter animations. */
const loaders = {
  About: () => import("../pages/About"),
  Services: () => import("../pages/Services"),
  Projects: () => import("../pages/Projects"),
  ProjectDetail: () => import("../pages/ProjectDetail"),
  Privacy: () => import("../pages/Privacy"),
  Terms: () => import("../pages/Terms"),
  Contact: () => import("../pages/Contact"),
  Blog: () => import("../pages/Blog"),
  Careers: () => import("../pages/Careers"),
  NotFound: () => import("../pages/NotFound"),
};

const About = lazy(loaders.About);
const Services = lazy(loaders.Services);
const Projects = lazy(loaders.Projects);
const ProjectDetail = lazy(loaders.ProjectDetail);
const Privacy = lazy(loaders.Privacy);
const Terms = lazy(loaders.Terms);
const Contact = lazy(loaders.Contact);
const Blog = lazy(loaders.Blog);
const Careers = lazy(loaders.Careers);
const NotFound = lazy(loaders.NotFound);

export default function AppRoutes() {
  const location = useLocation();
  const reduced = useReducedMotion();

  /* Warm the other routes once the browser is idle. */
  useEffect(() => {
    const id = setTimeout(() => Object.values(loaders).forEach((load) => load()), 1800);
    return () => clearTimeout(id);
  }, []);

  /* Leaving a page fades it out; the next one rises in. Scroll resets to the
     top in between, while nothing is visible, so there's no visible jump. */
  const motionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.28, ease: EASE },
      };

  return (
    <>
      <PageMeta />
      <HashScroll />
      <RepeatVisit />

      <AnimatePresence
        mode="wait"
        onExitComplete={scrollToTop}
      >
        <motion.div key={location.pathname} {...motionProps}>
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

/* For /services#cloud-style links: the target lives on a page that may still
   be loading, so keep looking for it for a couple of seconds. */
function HashScroll() {
  const { pathname, hash, key } = useLocation();

  /* `key` changes on every navigation, so clicking the same #link twice
     scrolls to it twice. */
  useEffect(() => {
    if (!hash) return;

    let frame = 0;
    let tries = 0;

    const seek = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) scrollToElement(el);
      else if (tries++ < 150) frame = requestAnimationFrame(seek);
    };

    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}

/* Going to the page you are already on (the logo on the home page, a nav link
   to the current page) doesn't swap the route, so the exit-and-reset above
   never runs. Glide back to the top instead. A different page is reset by
   AnimatePresence; a #link is handled by HashScroll. */
function RepeatVisit() {
  const { pathname, hash, key } = useLocation();
  const previous = useRef({ pathname, key });

  useEffect(() => {
    const before = previous.current;
    previous.current = { pathname, key };

    if (before.key !== key && before.pathname === pathname && !hash) {
      scrollToTop({ smooth: true });
    }
  }, [pathname, hash, key]);

  return null;
}

function RouteFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <span
        role="status"
        aria-label="Loading"
        className="h-9 w-9 animate-spin rounded-full border-[3px] border-hairline border-t-brand-600"
      />
    </div>
  );
}
