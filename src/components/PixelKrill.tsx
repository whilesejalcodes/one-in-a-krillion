type PixelKrillProps = {
  className?: string;
};

export default function PixelKrill({ className = "" }: PixelKrillProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Antennae */}
      <path
        d="M22 22 V14 H26 V8 H34 V4 H44"
        fill="none"
        stroke="#f45489"
        strokeWidth="2"
      />

      <path
        d="M18 22 V16 H14 V10 H20 V6 H30"
        fill="none"
        stroke="#ff83aa"
        strokeWidth="2"
      />

      {/* Head */}
      <path
        d="M14 20 H30 V24 H34 V36 H28 V40 H14 V36 H10 V26 H14 Z"
        fill="#f45489"
      />

      {/* Body segments */}
      <path
        d="M30 28 H42 V32 H48 V40 H44 V48 H36 V52 H24 V48 H30 V40 H34 V34 H30 Z"
        fill="#e83870"
      />

      <rect x="34" y="30" width="4" height="10" fill="#ff83aa" />
      <rect x="40" y="36" width="4" height="10" fill="#ff6799" />
      <rect x="32" y="44" width="8" height="4" fill="#ff83aa" />

      {/* Tail */}
      <path
        d="M24 46 H16 V42 H8 V50 H12 V56 H20 V52 H28 V48 Z"
        fill="#f45489"
      />

      {/* Head highlight */}
      <rect x="14" y="22" width="12" height="4" fill="#ff9aba" />

      {/* Eye */}
      <rect x="14" y="28" width="7" height="7" fill="#080f1b" />
      <rect x="15" y="28" width="2" height="2" fill="#ffffff" />

      {/* Little legs */}
      <path
        d="M22 38 V44 H18 M28 40 V46 H24 M34 42 V48"
        stroke="#ff83aa"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}
