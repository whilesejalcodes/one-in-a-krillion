import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type OceanSectionProps = {
  id: string;
  depth: number;
  zone: string;
  title: string;
  children?: ReactNode;
};

export default function OceanSection({
  id,
  depth,
  zone,
  title,
  children,
}: OceanSectionProps) {
  const headingRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = headingRef.current;

    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id={id} className={`ocean-section zone-${id}`}>
      <div className="ocean-section-content">
        <div
          ref={headingRef}
          className={`zone-heading-reveal ${
            isVisible ? "zone-heading-visible" : ""
          }`}
        >
          <div className="zone-label">
            <span>{depth.toLocaleString()}m</span>
            <span>·</span>
            <span>{zone}</span>
          </div>

          <h2 className="zone-title glitch-text">{title}</h2>
        </div>

        <div className="zone-content">{children}</div>
      </div>
    </section>
  );
}
