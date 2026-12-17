import { useEffect, useRef, useState } from "react";
import type { ReactNode, CSSProperties } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "article" | "section";
};

export default function Reveal({
  children,
  delay = 0,
  className = "",
  style,
  as: Component = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hasAppeared, setHasAppeared] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      setHasAppeared(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAppeared(true);
        }

        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: "120px 0px 120px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={(element) => {
        ref.current = element;
      }}
      className={`scroll-reveal ${
        hasAppeared ? "scroll-reveal-seen" : ""
      } ${visible ? "scroll-reveal-visible" : ""} ${className}`}
      style={
        {
          ...style,
          "--reveal-delay": `${delay}ms`,
        } as CSSProperties
      }
    >
      {children}
    </Component>
  );
}
