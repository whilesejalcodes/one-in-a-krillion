type SkillIconProps = {
  name: string;
};

export default function SkillIcon({ name }: SkillIconProps) {
  const icons: Record<string, React.ReactNode> = {
    "Gemini API": (
      <>
        <path
          d="M16 1 L20 12 L31 16 L20 20 L16 31 L12 20 L1 16 L12 12 Z"
          fill="#8b9cff"
        />
        <path d="M16 1 L20 12 L16 16 L12 12 Z" fill="#54ddf5" />
        <path d="M16 16 L20 20 L16 31 L12 20 Z" fill="#b68aff" />
      </>
    ),

    "Vector Embeddings": (
      <>
        <path
          d="M5 24 L12 8 L25 12 L26 26 L5 24 L25 12"
          stroke="#54ddf5"
          strokeWidth="2"
          fill="none"
        />
        <rect x="2" y="21" width="6" height="6" fill="#54ddf5" />
        <rect x="9" y="5" width="6" height="6" fill="#a18af4" />
        <rect x="22" y="9" width="6" height="6" fill="#f45489" />
        <rect x="23" y="23" width="6" height="6" fill="#54ddf5" />
      </>
    ),

    "Semantic Search": (
      <>
        <path
          d="M8 3 H20 V7 H24 V19 H20 V23 H8 V19 H4 V7 H8 Z"
          fill="none"
          stroke="#54ddf5"
          strokeWidth="2"
        />
        <path d="M22 22 L30 30" stroke="#54ddf5" strokeWidth="5" />
        <path
          d="M9 15 L14 9 L19 16"
          stroke="#a18af4"
          strokeWidth="2"
          fill="none"
        />
        <rect x="7" y="13" width="4" height="4" fill="#f45489" />
        <rect x="12" y="7" width="4" height="4" fill="#a18af4" />
        <rect x="17" y="14" width="4" height="4" fill="#54ddf5" />
      </>
    ),

    RAG: (
      <>
        <path
          d="M3 3 H17 L23 9 V28 H3 Z"
          fill="#263b52"
          stroke="#54ddf5"
          strokeWidth="2"
        />
        <path
          d="M17 3 V9 H23 M7 13 H18 M7 18 H15 M7 23 H13"
          stroke="#b9dce5"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M20 14 H29 V23 H24"
          stroke="#f45489"
          strokeWidth="3"
          fill="none"
        />
        <path d="M20 23 L26 18 V28 Z" fill="#f45489" />
      </>
    ),

    "Prompt Engineering": (
      <>
        <rect
          x="2"
          y="4"
          width="28"
          height="24"
          fill="#14243a"
          stroke="#a18af4"
          strokeWidth="2"
        />
        <path d="M2 10 H30" stroke="#a18af4" strokeWidth="2" />
        <rect x="5" y="6" width="2" height="2" fill="#f45489" />
        <rect x="9" y="6" width="2" height="2" fill="#ffd166" />
        <path
          d="M7 15 L13 19 L7 23 M17 23 H24"
          stroke="#54ddf5"
          strokeWidth="2"
          fill="none"
        />
      </>
    ),

    SQL: (
      <>
        <path d="M5 7 H27 V25 H23 V29 H9 V25 H5 Z" fill="#276a85" />
        <ellipse cx="16" cy="7" rx="11" ry="5" fill="#54ddf5" />
        <path
          d="M5 14 Q16 22 27 14 M5 21 Q16 29 27 21"
          stroke="#b9dce5"
          strokeWidth="2"
          fill="none"
        />
      </>
    ),

    "REST APIs": (
      <>
        <rect x="1" y="10" width="9" height="12" fill="#54ddf5" />
        <rect x="22" y="10" width="9" height="12" fill="#a18af4" />
        <path d="M10 12 H22 M22 20 H10" stroke="#b9dce5" strokeWidth="2" />
        <path d="M18 8 L23 12 L18 16 Z" fill="#f45489" />
        <path d="M14 16 L9 20 L14 24 Z" fill="#f45489" />
      </>
    ),

    Qdrant: (
      <>
        <path d="M16 2 L29 9 L16 16 L3 9 Z" fill="#ff83aa" />
        <path d="M3 9 L16 16 V30 L3 23 Z" fill="#e83870" />
        <path d="M16 16 L29 9 V23 L16 30 Z" fill="#9e2755" />
        <rect x="13" y="7" width="6" height="5" fill="#ffd0df" />
      </>
    ),

    Verilog: (
      <>
        <path d="M2 2 V30 H30" stroke="#8195b3" strokeWidth="2" fill="none" />
        <path
          d="M4 24 H9 V8 H17 V24 H23 V8 H30"
          stroke="#54ddf5"
          strokeWidth="3"
          fill="none"
        />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 32 32"
      className="custom-skill-icon"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {icons[name] ?? (
        <rect x="8" y="8" width="16" height="16" fill="#54ddf5" />
      )}
    </svg>
  );
}
