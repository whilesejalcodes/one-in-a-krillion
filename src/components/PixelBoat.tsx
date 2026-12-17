type PixelBoatProps = {
  className?: string;
};

export default function PixelBoat({ className = "" }: PixelBoatProps) {
  return (
    <svg
      viewBox="0 0 96 80"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Mast */}
      <rect x="48" y="4" width="4" height="52" fill="#182334" />

      {/* Pink flag */}
      <path d="M48 4 H24 V8 H16 V16 H24 V20 H48 Z" fill="#f45489" />

      {/* Sail */}
      <path d="M44 24 H36 V32 H28 V40 H20 V48 H44 Z" fill="#e4eff8" />

      {/* Boat hull */}
      <path d="M4 56 H92 V64 H84 V72 H16 V64 H4 Z" fill="#111c30" />

      {/* Hull highlight */}
      <rect x="12" y="56" width="72" height="4" fill="#8195b3" />

      {/* Window */}
      <rect x="60" y="60" width="8" height="4" fill="#54ddf5" />
    </svg>
  );
}
