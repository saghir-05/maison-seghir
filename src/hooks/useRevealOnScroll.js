import { useEffect } from "react";

/**
 * Reveals every [data-reveal] element once it enters the viewport.
 * A single observer keeps the interaction cheap and avoids layout wrappers.
 */
export function useRevealOnScroll(dep) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]")).filter(
      (el) => !el.classList.contains("is-in"),
    );
    if (!elements.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [dep]);
}
