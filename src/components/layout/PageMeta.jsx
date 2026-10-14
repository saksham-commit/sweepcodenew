import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaFor } from "../../lib/meta";

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);

  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }

  el.setAttribute("content", value);
}

/**
 * Keeps the tab title, the description and the link-preview tags in step with
 * the page being shown. Renders nothing.
 */
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = metaFor(pathname);

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
  }, [pathname]);

  return null;
}
