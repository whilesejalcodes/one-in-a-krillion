import type { CSSProperties } from "react";

const particles = Array.from({ length: 350 }, (_, i) => ({
  id: i,
  x: (i * 37.31) % 100,
  y: (i * 23.73) % 100,
  size: 2 + (i % 4),
  duration: 8 + (i % 12),
  delay: -(i % 15),
  opacity: 0.15 + (i % 5) * 0.1,
}));

const bubbles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: (i * 17.43) % 100,
  size: 4 + (i % 5) * 3,
  duration: 12 + (i % 10),
  delay: -(i * 2),
}));

export default function OceanAtmosphere() {
  return (
    <div className="ocean-atmosphere" aria-hidden="true">
      {/* Underwater sunlight */}
      <div className="underwater-rays">
        <div className="light-ray ray-one" />
        <div className="light-ray ray-two" />
        <div className="light-ray ray-three" />
      </div>

      {/* Floating particles */}
      <div className="particle-field">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="ocean-particle"
            style={
              {
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                "--particle-opacity": particle.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {/* Distant underwater particles */}
      <div className="distant-particle-field" />
      {/* Rising bubbles */}
      <div className="bubble-field">
        {bubbles.map((bubble) => (
          <span
            key={bubble.id}
            className="ocean-bubble"
            style={{
              left: `${bubble.x}%`,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              animationDuration: `${bubble.duration}s`,
              animationDelay: `${bubble.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
