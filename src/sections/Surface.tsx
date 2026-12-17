import PixelCloud from "../components/PixelCloud";
import PixelBoat from "../components/PixelBoat";

export default function Surface() {
  return (
    <section id="surface" className="surface">
      {/* Pixel-art clouds */}
      <PixelCloud className="surface-cloud cloud-one" />
      <PixelCloud className="surface-cloud cloud-two" />
      <PixelCloud className="surface-cloud cloud-three" />
      <PixelCloud className="surface-cloud cloud-four" />

      {/* Main heading */}
      <div className="surface-heading">
        <p className="surface-subtitle">ONE IN A KRILLION</p>

        <h1 className="surface-name glitch-text">SEJAL THAKUR</h1>

        <p className="surface-role">Developer · Engineer · Explorer</p>

        <p className="surface-description">There's more beneath the surface.</p>
      </div>

      {/* Ocean */}
      <div className="surface-ocean">
        <div className="ocean-wave wave-back" />
        <div className="ocean-wave wave-front" />
      </div>

      {/* Floating boat */}
      <PixelBoat className="surface-boat" />

      {/* Bottom controls */}
      <div className="surface-controls">
        <button
          className="pixel-button descent-button"
          onClick={() =>
            document.getElementById("about")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            })
          }
        >
          ▼ BEGIN DESCENT ▼
        </button>

        <div className="surface-meta">
          <span>DEPTH: 0m</span>
          <span>THE SURFACE</span>
        </div>
      </div>
    </section>
  );
}
