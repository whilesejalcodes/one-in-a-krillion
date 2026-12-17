import Reveal from "../components/Reveal";

export default function About() {
  const interests = [
    "Software Development",
    "Artificial Intelligence",
    "Computer Networks",
    "Electronics",
    "Embedded Systems",
  ];

  const hobbies = [
    "Personal Finance",
    "Listening to Music",
    "Coloring",
    "Junk Journaling",
  ];

  const games = ["Sudoku", "Patches", "Krillion", "Krillocity", "Perceptle"];

  return (
    <div className="about-layout">
      {/* Introduction */}

      <Reveal delay={0} className="dive-card about-intro">
        <span className="card-label">01 / INTRODUCTION</span>

        <h3>Hey, I'm Sejal!</h3>

        <p>
          I'm a third-year Electronics and Communication Engineering student
          specialising in Artificial Intelligence at IGDTUW, Delhi.
        </p>

        <p>
          I like building things, figuring out how they work, and asking a few
          too many questions along the way.
        </p>

        <p>
          Most of my projects revolve around software, AI and engineering. I
          enjoy exploring both hardware and software, especially when I get to
          bring the two together.
        </p>
      </Reveal>

      {/* Education */}

      <Reveal delay={120} className="dive-card education-card">
        <span className="card-label">02 / EDUCATION</span>

        <h3>IGDTUW</h3>

        <p>Indira Gandhi Delhi Technical University for Women</p>

        <p>B.Tech — Electronics and Communication Engineering with AI</p>

        <span className="education-year">2024 — 2028</span>

        <div className="education-stats">
          <div>
            <span className="stat-value">9.31</span>
            <span className="stat-label">CGPA</span>
          </div>

          <div>
            <span className="stat-value">3rd</span>
            <span className="stat-label">YEAR</span>
          </div>
        </div>
      </Reveal>

      {/* Technical interests */}

      <Reveal delay={0} className="dive-card">
        <span className="card-label">03 / TECHNICAL INTERESTS</span>

        <h3>Things I like exploring</h3>

        <div className="pixel-tags">
          {interests.map((interest) => (
            <span key={interest} className="pixel-tag">
              {interest}
            </span>
          ))}
        </div>
      </Reveal>

      {/* Personal interests */}

      <Reveal delay={120} className="dive-card">
        <span className="card-label">04 / BEYOND ENGINEERING</span>

        <h3>When I'm not coding</h3>

        <div className="pixel-tags">
          {hobbies.map((hobby) => (
            <span key={hobby} className="pixel-tag">
              {hobby}
            </span>
          ))}
        </div>
      </Reveal>

      {/* Games */}

      <Reveal delay={0} className="dive-card games-card">
        <span className="card-label">05 / DAILY GAMES</span>

        <h3>A little too competitive with myself.</h3>

        <p>
          I love playing puzzles and daily browser games. And yes, Krillion is
          the reason this website looks the way it does.
        </p>

        <div className="game-grid">
          {games.map((game) => (
            <div key={game} className="game-tile">
              <span className="game-icon">◆</span>
              <span>{game}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
