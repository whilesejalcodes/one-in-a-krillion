type PixelCreatureProps = {
  type: "fish" | "jellyfish" | "squid" | "anglerfish";
  className?: string;
};

export default function PixelCreature({
  type,
  className = "",
}: PixelCreatureProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {type === "fish" && (
        <>
          <path
            d="M16 24 H24 V18 H40 V24 H48 V40 H40 V46 H24 V40 H16 Z"
            fill="#54ddf5"
          />

          <path d="M16 28 H8 V20 H2 V44 H8 V36 H16 Z" fill="#278fa8" />

          <rect x="26" y="20" width="12" height="5" fill="#b9f5ff" />
          <rect x="38" y="27" width="5" height="5" fill="#080f1b" />
          <rect x="39" y="27" width="2" height="2" fill="#ffffff" />
          <rect x="25" y="30" width="4" height="10" fill="#278fa8" />
        </>
      )}

      {type === "jellyfish" && (
        <>
          <path
            d="M12 32 V20 H18 V12 H26 V6 H38 V12 H46 V20 H52 V32 Z"
            fill="#a18af4"
          />

          <rect x="18" y="20" width="28" height="8" fill="#c5b5ff" />
          <rect x="24" y="12" width="14" height="5" fill="#e1d7ff" />

          <path
            d="M16 32 V44 H20 V54 M26 32 V48 H30 V60 M38 32 V44 H34 V54 M46 32 V46 H50 V56"
            fill="none"
            stroke="#a18af4"
            strokeWidth="3"
          />
        </>
      )}

      {type === "squid" && (
        <>
          <path
            d="M26 4 H38 V12 H44 V24 H48 V36 H16 V24 H20 V12 H26 Z"
            fill="#bd709e"
          />

          <path d="M20 12 H10 V28 H16 M44 12 H54 V28 H48" fill="#8d527e" />

          <rect x="26" y="12" width="6" height="12" fill="#e4a1c7" />
          <rect x="22" y="29" width="6" height="6" fill="#080f1b" />
          <rect x="36" y="29" width="6" height="6" fill="#080f1b" />

          <path
            d="M20 36 V48 H14 V56 M28 36 V58 M36 36 V58 M44 36 V48 H50 V56"
            stroke="#bd709e"
            strokeWidth="4"
            fill="none"
          />
        </>
      )}

      {type === "anglerfish" && (
        <>
          <path
            d="M12 26 H20 V18 H42 V24 H50 V42 H42 V50 H20 V44 H12 Z"
            fill="#344963"
          />

          <path d="M12 30 H4 V22 H0 V48 H4 V40 H12 Z" fill="#26374d" />

          <path
            d="M32 18 V8 H44 V4 H54 V12"
            stroke="#8195b3"
            strokeWidth="3"
            fill="none"
          />

          <rect x="50" y="10" width="8" height="8" fill="#e4eff8" />
          <rect x="38" y="26" width="6" height="6" fill="#a18af4" />
          <rect x="32" y="36" width="18" height="10" fill="#03060c" />

          <path
            d="M34 36 V40 H38 V36 M42 36 V40 H46 V36 M38 46 V42 H42 V46"
            fill="#e4eff8"
          />
        </>
      )}
    </svg>
  );
}
