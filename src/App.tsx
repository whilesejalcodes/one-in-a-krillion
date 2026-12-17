import Surface from "./sections/Surface";
import Navigation from "./components/Navigation";
import OceanSection from "./components/OceanSection";
import DiveHUD from "./components/DiveHUD";
import DepthRuler from "./components/DepthRuler";
import OceanAtmosphere from "./components/OceanAtmosphere";
import KrillCompanion from "./components/KrillCompanion";
import MarineLife from "./components/MarineLife";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Cinema from "./sections/Cinema";
import Snapshots from "./sections/Snapshots";
import Contact from "./sections/Contact";
function App() {
  return (
    <>
      <div className="crt-overlay" aria-hidden="true" />

      <Navigation />
      <DiveHUD />
      <DepthRuler />
      <KrillCompanion />

      <main>
        <Surface />

        <div className="ocean-world">
          <OceanAtmosphere />
          <MarineLife />
          <OceanSection
            id="about"
            depth={100}
            zone="Sunlight Zone"
            title="About Me"
          >
            <About />
          </OceanSection>

          <OceanSection
            id="skills"
            depth={500}
            zone="Twilight Zone"
            title="Technical Skills"
          >
            <Skills />
          </OceanSection>

          <OceanSection
            id="projects"
            depth={1500}
            zone="Midnight Zone"
            title="Projects"
          >
            <Projects />
          </OceanSection>

          <OceanSection
            id="experience"
            depth={3000}
            zone="Deep Ocean"
            title="Experience & Achievements"
          >
            <Experience />
          </OceanSection>

          <OceanSection
            id="cinema"
            depth={4500}
            zone="Abyssal Zone"
            title="The Sunken Cinema"
          >
            <Cinema />
          </OceanSection>

          <OceanSection
            id="snapshots"
            depth={6000}
            zone="Hadal Zone"
            title="Snapshots"
          >
            <Snapshots />
          </OceanSection>

          <OceanSection
            id="contact"
            depth={10000}
            zone="The Ocean Floor"
            title="Let's Connect"
          >
            <Contact />
          </OceanSection>
        </div>
      </main>
    </>
  );
}

export default App;
