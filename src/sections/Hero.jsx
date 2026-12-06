import { lazy, Suspense, useState } from "react";
import AnimatedCounter from "../components/AnimatedCounter";

const HeroExperience = lazy(() =>
  import("../components/Models/hero_models/HeroExperience"),
);

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Hero = () => {
  const [showExperience, setShowExperience] = useState(false);

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-layout">
        <header className="hero-copy">
          <div className="hero-copy-inner">
            <p className="hero-kicker">
              <span className="hero-kicker-mark" aria-hidden="true" />
              Portfolio <span aria-hidden="true">/</span> 2026
            </p>

            <h1 id="hero-title">
              Naitik <span>Gupta</span>
            </h1>

            <p className="hero-role">
              I build software that turns complex ideas into useful products.
            </p>

            <p className="hero-description">
              Computer Science and Engineering student at KIET, working across
              full-stack development, AI-agent governance, and applied machine
              learning.
            </p>

            <div className="hero-availability">
              <span className="availability-dot" aria-hidden="true" />
              Open to software engineering and data science internships
              <span className="hero-availability-detail">Ghaziabad, India</span>
            </div>

            <div className="hero-actions">
              <a className="hero-action-primary" href="#projects">
                Explore selected work <ArrowIcon />
              </a>
              <a className="hero-action-secondary" href="#contact">
                Get in touch
              </a>
            </div>

            <ul className="hero-specialties" aria-label="Areas of focus">
              <li>Full-stack products</li>
              <li>AI systems</li>
              <li>Data science</li>
            </ul>

            <p className="hero-education">
              B.Tech CSE <span aria-hidden="true">·</span> KIET Deemed to be
              University <span aria-hidden="true">·</span> 2024–2028
              <span aria-hidden="true">·</span> CGPA 8.27/10
            </p>
          </div>
        </header>

        <figure className="hero-3d-layout" aria-label="Interactive 3D workspace">
          {showExperience ? (
            <Suspense
              fallback={
                <div className="hero-scene-placeholder hero-scene-loading" role="status">
                  Loading the interactive workspace…
                </div>
              }
            >
              <HeroExperience />
            </Suspense>
          ) : (
            <div className="hero-scene-placeholder">
              <div className="hero-scene-prompt">
                <span className="hero-scene-kicker">A workspace in progress</span>
                <button
                  className="hero-scene-load"
                  type="button"
                  onClick={() => setShowExperience(true)}
                >
                  Explore the room <ArrowIcon />
                </button>
              </div>
              <span className="hero-scene-index" aria-hidden="true">01 / 03</span>
            </div>
          )}
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
