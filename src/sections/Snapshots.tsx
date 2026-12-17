import { useEffect, useState } from "react";
import { snapshots } from "../data/snapshots";
import Reveal from "../components/Reveal";

const PHOTOS_PER_BATCH = 12;

const rotations = [-3, 2, -2, 3, -1, 2];

export default function Snapshots() {
  const [visibleCount, setVisibleCount] = useState(PHOTOS_PER_BATCH);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  function handlePrevious() {
    setSelectedIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + snapshots.length) % snapshots.length,
    );
  }

  function handleNext() {
    setSelectedIndex((previous) =>
      previous === null ? null : (previous + 1) % snapshots.length,
    );
  }

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft") {
        handlePrevious();
      }

      if (event.key === "ArrowRight") {
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <div className="snapshot-section">
      {/* Introduction */}

      <Reveal className="snapshot-intro">
        <h3>Through my lens</h3>

        <p>
          A collection of little moments, places, and things that made me stop
          and take a picture.
        </p>
      </Reveal>

      {/* Scrapbook gallery */}

      <div className="snapshot-gallery">
        {snapshots.slice(0, visibleCount).map((photo, index) => (
          <Reveal
            key={photo.id}
            className="snapshot-card-reveal"
            delay={(index % 4) * 90}
          >
            <button
              type="button"
              className="snapshot-polaroid"
              style={{
                transform: `rotate(${rotations[index % rotations.length]}deg)`,
              }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${photo.alt}`}
            >
              <span className="snapshot-tape" aria-hidden="true" />

              <div className="snapshot-image">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>

              <div className="snapshot-caption">
                <span>No. {String(index + 1).padStart(2, "0")}</span>

                <span aria-hidden="true">✧</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Load more photographs */}

      <Reveal className="snapshot-footer">
        <p>
          {Math.min(visibleCount, snapshots.length)} / {snapshots.length}{" "}
          photographs discovered
        </p>

        {visibleCount < snapshots.length && (
          <button
            type="button"
            className="snapshot-load-more"
            onClick={() =>
              setVisibleCount((previous) =>
                Math.min(previous + PHOTOS_PER_BATCH, snapshots.length),
              )
            }
          >
            Discover More Memories ↓
          </button>
        )}
      </Reveal>

      {/* Full-screen photograph viewer */}

      {selectedIndex !== null && snapshots[selectedIndex] && (
        <div
          className="snapshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="snapshot-close"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close photograph"
          >
            ×
          </button>

          <button
            type="button"
            className="snapshot-previous"
            aria-label="Previous photograph"
            onClick={(event) => {
              event.stopPropagation();
              handlePrevious();
            }}
          >
            ←
          </button>

          <div
            className="snapshot-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={snapshots[selectedIndex].src}
              alt={snapshots[selectedIndex].alt}
            />

            <p>
              {selectedIndex + 1} / {snapshots.length}
            </p>
          </div>

          <button
            type="button"
            className="snapshot-next"
            aria-label="Next photograph"
            onClick={(event) => {
              event.stopPropagation();
              handleNext();
            }}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
