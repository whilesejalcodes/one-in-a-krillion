import { zones } from "../data/zones";
import useDiveProgress from "../hooks/useDiveProgress";
import { useEffect, useState } from "react";
export default function DiveHUD() {
  const { depth, activeZone, isUnderwater } = useDiveProgress();

  const [hideHUD, setHideHUD] = useState(false);

  useEffect(() => {
    function checkCompletion() {
      const completion = document.querySelector(".dive-completion");

      if (!completion) {
        setHideHUD(false);
        return;
      }

      const rect = completion.getBoundingClientRect();

      setHideHUD((rect.top <= 150 && rect.bottom > 0) || rect.bottom <= 0);
    }

    checkCompletion();

    window.addEventListener("scroll", checkCompletion, {
      passive: true,
    });

    window.addEventListener("resize", checkCompletion);

    return () => {
      window.removeEventListener("scroll", checkCompletion);
      window.removeEventListener("resize", checkCompletion);
    };
  }, []);

  if (!isUnderwater || hideHUD) return null;

  return (
    <div className="dive-hud">
      {/* Depth counter */}
      <div className="hud-panel hud-depth">
        <span className="hud-label">DEPTH</span>

        <span className="hud-depth-value">
          {depth.toLocaleString("en-US")}m
        </span>
      </div>

      {/* Progress indicator */}
      <div className="hud-progress">
        <div className="progress-squares">
          {zones.slice(1).map((zone, index) => (
            <span
              key={zone.id}
              className={`progress-square ${
                index + 1 === activeZone
                  ? "square-active"
                  : index + 1 < activeZone
                    ? "square-completed"
                    : ""
              }`}
            />
          ))}
        </div>

        <span className="hud-label">
          ZONE {activeZone} OF {zones.length - 1}
        </span>
      </div>

      {/* Current ocean zone */}
      <div className="hud-panel hud-zone">
        <span className="hud-label">CURRENT ZONE</span>

        <span className="hud-zone-value">{zones[activeZone].name}</span>
      </div>
    </div>
  );
}
