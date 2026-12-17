import type { CSSProperties } from "react";
import ProjectIcon from "../components/ProjectIcon";
import Reveal from "../components/Reveal";
const projects = [
  {
    title: "Adaptive AI Agent",
    type: "ai",
    accent: "#a18af4",
    description:
      "An AI-powered conversational application that uses contextual memory to provide more personalised and relevant responses.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Firebase",
      "Qdrant",
      "Gemini API",
    ],
    github: "https://github.com/whilesejalcodes/adaptive-ai",
    demo: "https://adaptive-ai-adaptive-ai-agent-sc67-mocha.vercel.app",
  },
  {
    title: "Sejora",
    type: "finance",
    accent: "#5ed6a1",
    description:
      "A personal finance application that helps users manage their finances, visualise spending habits and gain AI-powered financial insights.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Firebase",
      "Recharts",
      "Gemini API",
      "Zod",
      "Vitest",
    ],
    github: "https://github.com/whilesejalcodes/sejora-personal-finance",
    demo: "https://sejora.onrender.com/",
  },
  {
    title: "Network Packet Analyzer",
    type: "network",
    accent: "#54ddf5",
    description:
      "A network packet analysis application with a multithreaded C++ engine for processing PCAP files and a web interface for visualising network traffic.",
    technologies: [
      "C++17",
      "pthreads",
      "PCAP",
      "Node.js",
      "Express.js",
      "TypeScript",
      "React",
      "Vite",
    ],
    github: "https://github.com/whilesejalcodes/Network_Packet_Analyser",
    demo: "https://network-packet-analyser.onrender.com/",
  },
  {
    title: "Credit Risk Assessment Dashboard",
    type: "credit",
    accent: "#ffd166",
    description:
      "A machine learning project that analyses financial and demographic data to assess credit risk and predict creditworthiness.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    github:
      "https://github.com/whilesejalcodes/Credit-Risk-Assessment-Dashboard",
    demo: "https://credit-risk-assessment-dashboard.streamlit.app/",
  },
  {
    title: "SignalSense",
    type: "traffic",
    accent: "#f45489",
    description:
      "An adaptive traffic signal solution designed to address traffic congestion through intelligent traffic management.",
    technologies: ["Embedded Systems", "Electronics", "Design Thinking"],
    achievement: "2nd Place — TI WiSH Hardware Track",
    github: "https://github.com/whilesejalcodes/SignalSense",
    demo: "https://smart-junction-peach.vercel.app/",
  },
  {
    title: "Smart Fire Alarm System",
    type: "fire",
    accent: "#ff7043",
    description:
      "A multi-sensor fire detection system that combines temperature, smoke and flame sensor readings to identify potential fire hazards.",
    technologies: ["Arduino", "Embedded C", "Wokwi", "Sensors"],
    github: "https://github.com/whilesejalcodes/Fire_Alarm_System",
    demo: "https://wokwi.com/projects/481039879796661249",
  },
];

export default function Projects() {
  return (
    <div className="projects-section">
      <div className="projects-layout">
        {projects.map((project, index) => (
          <Reveal
            as="article"
            key={project.title}
            className="dive-card project-card"
            delay={(index % 2) * 140}
            style={
              {
                "--project-accent": project.accent,
                "--project-glow": `${project.accent}40`,
              } as CSSProperties
            }
          >
            <div className="project-header">
              <span className="card-label">
                DISCOVERY / {String(index + 1).padStart(3, "0")}
              </span>

              <ProjectIcon type={project.type} />
            </div>

            <h3>{project.title}</h3>

            {project.achievement && (
              <div className="project-achievement">★ {project.achievement}</div>
            )}

            <p className="project-description">{project.description}</p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology} className="project-tag">
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <i className="devicon-github-original" />
                GITHUB ↗
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link demo-link"
                >
                  LIVE DEMO ↗
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={100} className="projects-bottom-reveal">
        <a
          href="https://github.com/whilesejalcodes"
          target="_blank"
          rel="noopener noreferrer"
          className="explore-github"
        >
          <i className="devicon-github-original" />
          EXPLORE MORE ON GITHUB ↗
        </a>

        <p className="projects-footer-text">More discoveries await.</p>
      </Reveal>
    </div>
  );
}
