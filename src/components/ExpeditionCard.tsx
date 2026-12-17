import { useState } from "react";
import type { CSSProperties } from "react";
import type { JourneyItem } from "../data/journey";

interface ExpeditionCardProps {
  item: JourneyItem;
  index: number;
  variant?: "experience" | "achievement" | "compact";
  accent?: string;
  onCertificate?: (certificate: string) => void;
}

export default function ExpeditionCard({
  item,
  index,
  variant = "compact",
  accent = "#54ddf5",
  onCertificate,
}: ExpeditionCardProps) {
  const [logoError, setLogoError] = useState(false);

  const label =
    variant === "experience"
      ? "LOG"
      : variant === "achievement"
        ? "ACHIEVEMENT"
        : "RECORD";

  return (
    <article
      className={`expedition-card expedition-card--${variant}`}
      style={{ "--entry-accent": accent } as CSSProperties}
    >
      <div className="expedition-card-header">
        <span className="expedition-card-label">
          {label} / {String(index + 1).padStart(2, "0")}
        </span>

        {item.upcoming && (
          <span className="expedition-badge upcoming-badge">
            <span className="status-light" />
            UPCOMING
          </span>
        )}

        {variant === "achievement" && (
          <span className="expedition-badge">UNLOCKED</span>
        )}
      </div>

      <div className="expedition-card-body">
        <div className="expedition-logo">
          {!logoError ? (
            <img
              src={`${import.meta.env.BASE_URL}images/organisations/${item.logo}`}
              alt={`${item.organisation} logo`}
              loading="lazy"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span aria-hidden="true">◆</span>
          )}
        </div>

        <div className="expedition-card-content">
          <h3>{item.title}</h3>

          <div className="expedition-organisation">{item.organisation}</div>

          {item.period && (
            <div className="expedition-period">▦ {item.period}</div>
          )}

          <p className="expedition-description">{item.description}</p>

          {item.skills && (
            <div className="expedition-tags">
              {item.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          )}

          {item.certificate && onCertificate && (
            <button
              type="button"
              className="expedition-certificate"
              onClick={() => onCertificate(item.certificate!)}
            >
              ▣ VIEW CERTIFICATE ↗
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
