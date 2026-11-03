import { useEffect, useState } from "react";

/** Highlights the navigation item matching the section in the viewport. */
export function useActiveSection(ids, routeKey = "") {
  const key = ids.join("|");
  const [active, setActive] = useState(ids[0] || "");

  useEffect(() => {
    const sections = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.28;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= probe) current = section.id;
      }

      // At the very bottom, the last link should be active.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }

      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [key, routeKey]);

  return active;
}
