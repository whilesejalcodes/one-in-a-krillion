import { Mail, BookOpen, Radio, ArrowUp, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "../components/Reveal";

const channels = [
  {
    name: "GitHub",
    username: "@whilesejalcodes",
    href: "https://github.com/whilesejalcodes",
    icon: FaGithub,
    color: "#d9d5ff",
  },
  {
    name: "LinkedIn",
    username: "Sejal Thakur",
    href: "https://www.linkedin.com/in/sejalthakur24/",
    icon: FaLinkedin,
    color: "#68c8ff",
  },
  {
    name: "Email",
    username: "sejalthakurofficial@gmail.com",
    href: "mailto:sejalthakurofficial@gmail.com",
    icon: Mail,
    color: "#ff8eb8",
  },
  {
    name: "X / Twitter",
    username: "@sejnotfound",
    href: "https://x.com/sejnotfound",
    icon: null,
    color: "#e0e0e0",
  },
  {
    name: "Medium",
    username: "@sejal.thakur0124",
    href: "https://medium.com/@sejal.thakur0124",
    icon: BookOpen,
    color: "#a6e6b5",
  },
];

export default function Contact() {
  function returnToSurface() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div className="contact-station">
      {/* Communication signal */}

      <Reveal className="contact-signal">
        <div className="signal-orbit signal-orbit-one" />
        <div className="signal-orbit signal-orbit-two" />
        <div className="signal-orbit signal-orbit-three" />

        <div className="signal-core">
          <Radio size={42} strokeWidth={1.5} />
        </div>
      </Reveal>

      <Reveal className="signal-status" delay={100}>
        <span className="signal-status-dot" />
        SIGNAL ESTABLISHED
      </Reveal>

      {/* Introduction */}

      <Reveal className="contact-intro" delay={120}>
        <h3>You made it to the bottom!</h3>

        <p>
          Thanks for exploring my little corner of the internet. Feel free to
          reach out, whether it's about tech, opportunities, or just to say hi.
        </p>
      </Reveal>

      {/* Communication channels */}

      <div className="contact-channels">
        <Reveal>
          <div className="channel-heading">
            AVAILABLE COMMUNICATION CHANNELS
          </div>
        </Reveal>

        {channels.map((channel, index) => {
          const Icon = channel.icon;

          return (
            <Reveal
              key={channel.name}
              className="contact-channel-reveal"
              delay={(index % 3) * 90}
            >
              <a
                href={channel.href}
                target={channel.name === "Email" ? undefined : "_blank"}
                rel={
                  channel.name === "Email" ? undefined : "noopener noreferrer"
                }
                className="contact-channel"
                style={{ color: channel.color }}
              >
                <span className="channel-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="channel-icon">
                  {Icon ? (
                    <Icon size={25} />
                  ) : (
                    <span className="channel-x">𝕏</span>
                  )}
                </div>

                <div className="channel-info">
                  <h4>{channel.name}</h4>
                  <p>{channel.username}</p>
                </div>

                <ArrowUpRight size={18} className="channel-arrow" />
              </a>
            </Reveal>
          );
        })}
      </div>

      {/* Game completion screen */}

      <Reveal className="dive-completion" delay={100}>
        <span className="completion-decoration">✧ ◆ ✧</span>

        <p className="completion-label">EXPLORATION COMPLETE</p>

        <h3>DIVE COMPLETE!</h3>

        <div className="completion-squares">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} />
          ))}
        </div>

        <p className="completion-stats">7 / 7 ZONES EXPLORED</p>

        <p className="completion-depth">MAXIMUM DEPTH: 10,000m</p>

        <button
          type="button"
          className="return-surface"
          onClick={returnToSurface}
        >
          <ArrowUp size={18} />
          RETURN TO SURFACE
        </button>
      </Reveal>

      {/* Footer */}

      <Reveal as="section" className="contact-footer-reveal">
        <footer className="ocean-footer">
          <p>ONE IN A KRILLION</p>

          <span>Designed & developed by Sejal Thakur</span>

          <span>
            Inspired by{" "}
            <a
              href="https://krillion.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              Krillion
            </a>
          </span>

          <span className="footer-krill">♡</span>
        </footer>
      </Reveal>
    </div>
  );
}
