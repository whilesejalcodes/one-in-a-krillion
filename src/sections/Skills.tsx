import SkillIcon from "../components/SkillIcon";
import Reveal from "../components/Reveal";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", icon: "cplusplus" },
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", symbol: "SQL" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React", icon: "react" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Vite", icon: "vitejs" },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs", symbol: "API" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Firebase", icon: "firebase" },
      { name: "Qdrant", symbol: "Q" },
    ],
  },
  {
    title: "AI, ML & LLMs",
    skills: [
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Matplotlib", icon: "matplotlib" },
      { name: "Scikit-learn", icon: "scikitlearn" },
      { name: "Gemini API", symbol: "✦" },
      { name: "Vector Embeddings", symbol: "VEC" },
      { name: "Semantic Search", symbol: "SEM" },
      { name: "RAG", symbol: "RAG" },
      { name: "Prompt Engineering", symbol: "PE" },
    ],
  },
  {
    title: "Engineering & Developer Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "MATLAB", icon: "matlab" },
      { name: "Verilog", symbol: "HDL" },
      { name: "Arduino", icon: "arduino" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];

export default function Skills() {
  return (
    <div className="skills-layout">
      {skillCategories.map((category, index) => (
        <Reveal
          className="dive-card skill-category"
          key={category.title}
          delay={(index % 2) * 120}
        >
          <span className="card-label">
            INVENTORY / {String(index + 1).padStart(2, "0")}
          </span>

          <h3>{category.title}</h3>

          <div className="skill-grid">
            {category.skills.map((skill, skillIndex) => (
              <div
                className="skill-tile"
                key={skill.name}
                style={{
                  animationDelay: `${
                    180 + (index % 2) * 120 + skillIndex * 55
                  }ms`,
                }}
              >
                {skill.icon ? (
                  <i
                    className={`devicon-${skill.icon}-${
                      skill.icon === "express" ? "original" : "plain"
                    } colored skill-icon`}
                    aria-hidden="true"
                  />
                ) : (
                  <SkillIcon name={skill.name} />
                )}

                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
