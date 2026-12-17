import { zones } from "../data/zones";
import useDiveProgress from "../hooks/useDiveProgress";

export default function DepthRuler() {
  const { depth, activeZone, isUnderwater } = useDiveProgress();

  if (!isUnderwater) return null;

  const nextZone = Math.min(activeZone + 1, zones.length - 1);

  const startDepth = zones[activeZone].depth;
  const endDepth = zones[nextZone].depth;

  const progress =
    endDepth > startDepth
      ? Math.min(1, Math.max(0, (depth - startDepth) / (endDepth - startDepth)))
      : 0;

  const markerPosition = ((activeZone + progress) / (zones.length - 1)) * 100;
  function navigateTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <aside className="depth-ruler" aria-label="Depth navigation">
      <div className="ruler-track">
        {/* Small ruler markings */}
        {Array.from({ length: 51 }, (_, index) => (
          <div
            key={index}
            className={`ruler-tick ${index % 5 === 0 ? "major-tick" : ""}`}
            style={{
              top: `${(index / 50) * 100}%`,
            }}
          />
        ))}

        {/* Clickable depth labels */}
        {zones.map((zone, index) => (
          <button
            key={zone.id}
            className={`ruler-zone ${
              activeZone === index ? "ruler-zone-active" : ""
            }`}
            style={{
              top: `${(index / (zones.length - 1)) * 100}%`,
            }}
            onClick={() => navigateTo(zone.id)}
            title={`${zone.name} — ${zone.depth}m`}
            aria-label={`Navigate to ${zone.name}`}
          >
            <span className="ruler-depth-label">
              {zone.depth.toLocaleString("en-US")}m
            </span>

            <span className="ruler-zone-dot" />
          </button>
        ))}

        {/* Moving visitor marker */}
        <div
          className="ruler-marker"
          style={{ top: `${markerPosition}%` }}
          aria-hidden="true"
        >
          <span>YOU</span>
          <div className="marker-line" />
          <div className="marker-arrow" />
        </div>
      </div>
    </aside>
  );
}
