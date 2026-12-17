import PixelCreature from "./PixelCreature";
import type { CSSProperties } from "react";

type Creature = {
  type: "fish" | "jellyfish" | "squid" | "anglerfish";
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

const creatures: Creature[] = [
  { type: "fish", x: 12, y: 5, size: 48, duration: 9, delay: 0 },
  { type: "fish", x: 18, y: 6, size: 34, duration: 11, delay: -2 },
  { type: "fish", x: 23, y: 4, size: 28, duration: 8, delay: -4 },
  { type: "fish", x: 82, y: 10, size: 44, duration: 12, delay: -3 },

  { type: "jellyfish", x: 8, y: 18, size: 65, duration: 8, delay: -2 },
  { type: "jellyfish", x: 85, y: 23, size: 80, duration: 10, delay: -4 },
  { type: "squid", x: 15, y: 28, size: 70, duration: 12, delay: -5 },

  { type: "anglerfish", x: 84, y: 35, size: 90, duration: 10, delay: -3 },
  { type: "squid", x: 8, y: 42, size: 60, duration: 14, delay: -6 },

  { type: "jellyfish", x: 87, y: 52, size: 85, duration: 12, delay: -4 },
  { type: "anglerfish", x: 10, y: 60, size: 75, duration: 15, delay: -7 },

  { type: "jellyfish", x: 82, y: 70, size: 55, duration: 10, delay: -3 },
  { type: "anglerfish", x: 12, y: 82, size: 65, duration: 14, delay: -5 },

  { type: "jellyfish", x: 88, y: 91, size: 45, duration: 12, delay: -6 },
];

export default function MarineLife() {
  return (
    <div className="marine-life" aria-hidden="true">
      {creatures.map((creature, index) => (
        <div
          key={index}
          className={`marine-creature creature-${creature.type}`}
          style={
            {
              left: `${creature.x}%`,
              top: `${creature.y}%`,
              width: `${creature.size}px`,
              height: `${creature.size}px`,
              "--swim-duration": `${creature.duration}s`,
              animationDelay: `${creature.delay}s`,
            } as CSSProperties
          }
        >
          <PixelCreature type={creature.type} className="creature-sprite" />
        </div>
      ))}
    </div>
  );
}
