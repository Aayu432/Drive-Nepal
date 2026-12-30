import { useEffect, useRef, useState } from "react";

/**
 * Reveals an element once it enters the viewport, using IntersectionObserver.
 * Motion is applied purely in CSS (.reveal) so `prefers-reduced-motion` users
 * receive the final state instantly with no animation.
 */
export function useReveal({ threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = {}) {
  const ref = useRef(null);
  // Reveal immediately when IntersectionObserver is unavailable (e.g. older browsers).
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, visible];
}
