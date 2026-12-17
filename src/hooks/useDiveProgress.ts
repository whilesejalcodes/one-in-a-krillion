import { useEffect, useState } from "react";
import { zones } from "../data/zones";

export default function useDiveProgress() {
  const [depth, setDepth] = useState(0);
  const [activeZone, setActiveZone] = useState(0);
  const [isUnderwater, setIsUnderwater] = useState(false);

  useEffect(() => {
    function updateProgress() {
      const scrollY = window.scrollY;

      const positions = zones.map((zone) => {
        const element = document.getElementById(zone.id);

        return element ? element.getBoundingClientRect().top + scrollY : null;
      });

      let currentZone = 0;

      // Find the current section, ignoring missing elements.
      for (let i = 0; i < positions.length; i++) {
        const position = positions[i];

        if (position !== null && scrollY >= position - 10) {
          currentZone = i;
        }
      }

      // Find the next available section.
      let nextZone = currentZone;

      for (let i = currentZone + 1; i < zones.length; i++) {
        if (positions[i] !== null) {
          nextZone = i;
          break;
        }
      }

      const startPosition = positions[currentZone] ?? 0;
      const endPosition = positions[nextZone] ?? startPosition;

      const distance = endPosition - startPosition;

      const progress =
        distance > 0
          ? Math.min(1, Math.max(0, (scrollY - startPosition) / distance))
          : 0;

      const startDepth = zones[currentZone].depth;
      const endDepth = zones[nextZone].depth;

      const currentDepth = startDepth + (endDepth - startDepth) * progress;

      setDepth(Math.round(currentDepth));
      setActiveZone(currentZone);

      const aboutPosition = positions[1];

      setIsUnderwater(aboutPosition !== null && scrollY > aboutPosition * 0.6);
    }

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("load", updateProgress);

      observer.disconnect();
    };
  }, []);

  return { depth, activeZone, isUnderwater };
}
