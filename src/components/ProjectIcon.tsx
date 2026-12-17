type ProjectIconProps = {
  type: string;
};

export default function ProjectIcon({ type }: ProjectIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="project-icon"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Adaptive AI Agent */}
      {type === "ai" && (
        <>
          <path
            d="M10 8 H38 V12 H42 V32 H38 V36 H26 L16 44 V36 H10 V32 H6 V12 H10 Z"
            fill="#241c42"
            stroke="#a18af4"
            strokeWidth="2"
          />

          <rect x="14" y="17" width="6" height="6" fill="#a18af4" />
          <rect x="28" y="17" width="6" height="6" fill="#a18af4" />

          <path d="M16 28 H32" stroke="#54ddf5" strokeWidth="3" />

          <path d="M24 8 V2" stroke="#a18af4" strokeWidth="3" />

          <rect x="21" y="0" width="6" height="6" fill="#f45489" />
        </>
      )}

      {/* Sejora */}
      {type === "finance" && (
        <>
          <rect
            x="4"
            y="10"
            width="40"
            height="30"
            fill="#15352e"
            stroke="#5ed6a1"
            strokeWidth="2"
          />

          <path
            d="M8 10 V5 H36 V10"
            fill="none"
            stroke="#5ed6a1"
            strokeWidth="3"
          />

          <rect x="29" y="19" width="15" height="12" fill="#5ed6a1" />
          <rect x="33" y="23" width="4" height="4" fill="#15352e" />

          <path
            d="M10 30 L16 23 L21 27 L27 16"
            stroke="#b0f4d5"
            strokeWidth="2"
            fill="none"
          />
        </>
      )}

      {/* Network Packet Analyzer */}
      {type === "network" && (
        <>
          <path
            d="M24 8 V22 M8 38 V22 H40 V38 M24 22 V38"
            stroke="#54ddf5"
            strokeWidth="3"
            fill="none"
          />

          <rect x="16" y="2" width="16" height="12" fill="#54ddf5" />
          <rect x="3" y="33" width="10" height="12" fill="#278fa8" />
          <rect x="19" y="33" width="10" height="12" fill="#278fa8" />
          <rect x="35" y="33" width="10" height="12" fill="#278fa8" />

          <rect x="21" y="19" width="6" height="6" fill="#f45489" />
          <rect x="20" y="5" width="8" height="5" fill="#0b1525" />
        </>
      )}

      {/* Credit Risk Assessment */}
      {type === "credit" && (
        <>
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            fill="#302b1c"
            stroke="#ffd166"
            strokeWidth="2"
          />

          <path
            d="M10 10 V36 H38"
            stroke="#ffd166"
            strokeWidth="2"
            fill="none"
          />

          <rect x="14" y="25" width="5" height="11" fill="#b78b36" />
          <rect x="22" y="18" width="5" height="18" fill="#ffd166" />
          <rect x="30" y="12" width="5" height="24" fill="#ffe5a0" />
        </>
      )}

      {/* SignalSense */}
      {type === "traffic" && (
        <>
          <rect
            x="12"
            y="2"
            width="24"
            height="38"
            fill="#172538"
            stroke="#8195b3"
            strokeWidth="2"
          />

          <rect x="18" y="7" width="12" height="8" fill="#f45489" />
          <rect x="18" y="18" width="12" height="8" fill="#ffd166" />
          <rect x="18" y="29" width="12" height="8" fill="#5ed6a1" />

          <rect x="22" y="40" width="4" height="8" fill="#8195b3" />
        </>
      )}

      {/* Smart Fire Alarm */}
      {type === "fire" && (
        <>
          <path
            d="M22 2 V12 H30 V18 H36 V26 H40 V36 H34 V42 H14 V36 H8 V24 H14 V16 H18 V8 H22 Z"
            fill="#ff7043"
          />

          <path
            d="M24 17 V25 H30 V32 H34 V38 H14 V32 H18 V25 H24 Z"
            fill="#ffd166"
          />

          <path d="M22 29 H28 V39 H20 V34 H22 Z" fill="#fff0b3" />
        </>
      )}
    </svg>
  );
}
