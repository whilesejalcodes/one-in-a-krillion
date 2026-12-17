import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import ExpeditionCard from "../components/ExpeditionCard";
import Reveal from "../components/Reveal";

import {
  experiences,
  achievements,
  mentorships,
  leadership,
} from "../data/journey";

import { socials } from "../data/socials";

const experienceColors = ["#54ddf5", "#a78bfa", "#f45489", "#54ddf5"];

const achievementColors = ["#54ddf5", "#ffd166", "#a78bfa"];

export default function Experience() {
  const [certificate, setCertificate] = useState<string | null>(null);
  const [certificateError, setCertificateError] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const openCertificate = (file: string) => {
    setCertificateError(false);
    setCertificate(file);
  };

  useEffect(() => {
    if (certificate && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [certificate]);

  const closeCertificate = () => {
    dialogRef.current?.close();
    setCertificate(null);
  };

  return (
    <div className="deep-ocean-layout">
      {/* EXPERIENCE */}

      <section className="expedition-section">
        <Reveal className="expedition-section-heading">
          <span className="expedition-section-label">◆ DIVE LOG / 01</span>
          <h2>Expedition Log</h2>
          <p>Experience</p>
        </Reveal>

        <div className="expedition-timeline">
          {experiences.map((item, index) => (
            <Reveal
              key={item.organisation}
              className="expedition-timeline-entry"
              delay={(index % 2) * 120}
              style={
                {
                  "--checkpoint-color": experienceColors[index],
                } as CSSProperties
              }
            >
              <div className="expedition-checkpoint" aria-hidden="true">
                <span />
              </div>

              <ExpeditionCard
                item={item}
                index={index}
                variant="experience"
                accent={experienceColors[index]}
                onCertificate={openCertificate}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="expedition-section">
        <Reveal className="expedition-section-heading">
          <span className="expedition-section-label">◆ DIVE LOG / 02</span>
          <h2>Achievements Unlocked</h2>
          <p>Honours & Achievements</p>
        </Reveal>

        <div className="expedition-grid expedition-grid--three">
          {achievements.map((item, index) => (
            <Reveal
              key={item.organisation}
              delay={(index % 2) * 120}
              className="expedition-card-reveal"
            >
              <ExpeditionCard
                item={item}
                index={index}
                variant="achievement"
                accent={achievementColors[index]}
                onCertificate={openCertificate}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* MENTORSHIPS */}

      <section className="expedition-section">
        <Reveal className="expedition-section-heading">
          <span className="expedition-section-label">◆ DIVE LOG / 03</span>
          <h2>Fellow Explorers</h2>
          <p>Mentorships & Scholarships</p>
        </Reveal>

        <div className="expedition-grid expedition-grid--two">
          {mentorships.map((item, index) => (
            <Reveal
              key={item.organisation}
              delay={(index % 2) * 120}
              className="expedition-card-reveal"
            >
              <ExpeditionCard item={item} index={index} accent="#a78bfa" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* LEADERSHIP */}

      <section className="expedition-section">
        <Reveal className="expedition-section-heading">
          <span className="expedition-section-label">◆ DIVE LOG / 04</span>
          <h2>Crew Log</h2>
          <p>Leadership & Community</p>
        </Reveal>

        <div className="expedition-grid expedition-grid--three">
          {leadership.map((item, index) => (
            <Reveal
              key={item.organisation}
              delay={(index % 2) * 120}
              className="expedition-card-reveal"
            >
              <ExpeditionCard item={item} index={index} accent="#54ddf5" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* LINKEDIN */}

      <Reveal className="external-signal">
        <div className="signal-indicator" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="external-signal-content">
          <span className="expedition-section-label">EXTERNAL SIGNAL</span>
          <h3>More on LinkedIn</h3>
          <p>Find more about my professional journey.</p>
        </div>

        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="external-signal-button"
        >
          VIEW LINKEDIN ↗
        </a>
      </Reveal>

      {/* CERTIFICATE VIEWER */}

      <dialog
        ref={dialogRef}
        className="certificate-dialog"
        aria-label="Certificate viewer"
        onClose={() => setCertificate(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeCertificate();
          }
        }}
      >
        <div className="certificate-dialog-inner">
          <div className="certificate-dialog-header">
            <div>
              <span className="expedition-section-label">
                EXPEDITION ARCHIVE
              </span>
              <h3>Certificate</h3>
            </div>

            <button
              type="button"
              className="certificate-close"
              onClick={closeCertificate}
              aria-label="Close certificate"
            >
              X
            </button>
          </div>

          {certificate && !certificateError ? (
            <img
              src={`${import.meta.env.BASE_URL}images/certificates/${certificate}`}
              alt="Achievement or internship certificate"
              onError={() => setCertificateError(true)}
              className="certificate-image"
            />
          ) : (
            <p className="certificate-error">
              Certificate is not available yet.
            </p>
          )}
        </div>
      </dialog>
    </div>
  );
}
