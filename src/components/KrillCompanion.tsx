import PixelKrill from "./PixelKrill";
import useDiveProgress from "../hooks/useDiveProgress";

export default function KrillCompanion() {
  const { depth, isUnderwater } = useDiveProgress();

  if (!isUnderwater) return null;

  const verticalPosition = 25 + (depth / 10000) * 50;

  return (
    <div
      className="krill-companion"
      style={{
        top: `${verticalPosition}%`,
      }}
      aria-hidden="true"
    >
      <div className="krill-swimmer">
        <div className="krill-glow" />

        <PixelKrill className="krill-sprite" />

        <span className="krill-bubble krill-bubble-one" />
        <span className="krill-bubble krill-bubble-two" />
        <span className="krill-bubble krill-bubble-three" />
      </div>
    </div>
  );
}
