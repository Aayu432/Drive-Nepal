import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll position on client-side navigation. When the target route
 * includes a hash, scrolls to that element instead — so in-page anchors
 * (e.g. "/#how-it-works") work without a document reload.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
