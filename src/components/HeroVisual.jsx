const FocusMark = ({ kind }) => {
  if (kind === "product") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 7 3.5 12 8 17M16 7l4.5 5-4.5 5M14 5l-4 14" />
      </svg>
    );
  }

  if (kind === "governance") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 18V6M4 18h16M7 14l4-4 3 2 5-6" />
      <path d="M16 6h3v3" />
    </svg>
  );
};

const HeroVisual = () => {
  return (
    <figure className="hero-visual" aria-labelledby="hero-visual-title">
      <div className="hero-visual-grid" aria-hidden="true" />

      <header className="hero-visual-header">
        <div className="hero-visual-heading">
          <span className="hero-visual-mark" aria-hidden="true">NG</span>
          <div>
            <p id="hero-visual-title">Engineering snapshot</p>
            <span>Ideas shaped into useful systems</span>
          </div>
        </div>
        <span className="hero-visual-status">
          <i aria-hidden="true" />
          Available to build
        </span>
      </header>

      <div className="hero-visual-stage">
        <svg className="hero-visual-orbits" viewBox="0 0 700 500" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-gradient" x1="100" y1="40" x2="610" y2="450" gradientUnits="userSpaceOnUse">
              <stop stopColor="#72C6FF" stopOpacity=".08" />
              <stop offset=".5" stopColor="#72C6FF" stopOpacity=".62" />
              <stop offset="1" stopColor="#9A8CFF" stopOpacity=".18" />
            </linearGradient>
            <radialGradient id="core-glow">
              <stop stopColor="#55B9FF" stopOpacity=".24" />
              <stop offset="1" stopColor="#55B9FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="350" cy="242" r="160" stroke="url(#orbit-gradient)" strokeDasharray="2 9" />
          <circle cx="350" cy="242" r="108" stroke="#8CBCEB" strokeOpacity=".16" />
          <circle cx="350" cy="242" r="73" fill="url(#core-glow)" />
          <path d="M350 242 145 105M350 242 555 204M350 242 184 397" stroke="url(#orbit-gradient)" strokeWidth="1.5" />
          <circle cx="145" cy="105" r="4" fill="#72C6FF" />
          <circle cx="555" cy="204" r="4" fill="#A59AFF" />
          <circle cx="184" cy="397" r="4" fill="#54D6B3" />
          <path d="M350 35v414M90 242h520" stroke="#A9C9E7" strokeOpacity=".055" strokeDasharray="3 8" />
        </svg>

        <div className="hero-visual-core">
          <span className="hero-visual-core-mark">NG</span>
          <span className="hero-visual-core-rule" />
          <strong>Build with intent</strong>
          <small>DESIGN · ENGINEER · SHIP</small>
        </div>

        <article className="hero-visual-node hero-visual-node-product">
          <span className="hero-visual-node-icon"><FocusMark kind="product" /></span>
          <div>
            <span className="hero-visual-node-overline">01 / PRODUCT SYSTEMS</span>
            <strong>Full-stack products</strong>
            <small>Interfaces · APIs · Platforms</small>
          </div>
        </article>

        <article className="hero-visual-node hero-visual-node-governance">
          <span className="hero-visual-node-icon hero-visual-node-icon-violet"><FocusMark kind="governance" /></span>
          <div>
            <span className="hero-visual-node-overline">02 / AI GOVERNANCE</span>
            <strong>Accountable AI systems</strong>
            <small>Policy · Approval · Audit</small>
          </div>
        </article>

        <article className="hero-visual-node hero-visual-node-data">
          <span className="hero-visual-node-icon hero-visual-node-icon-green"><FocusMark kind="data" /></span>
          <div>
            <span className="hero-visual-node-overline">03 / APPLIED ML</span>
            <strong>Data into decisions</strong>
            <small>Explore · Model · Evaluate</small>
          </div>
        </article>

        <div className="hero-visual-code" aria-label="Code sample from the Abhed governance project">
          <div className="hero-visual-code-header">
            <span className="hero-visual-code-dot" />
            <span>abhed / policy-engine.ts</span>
            <span className="hero-visual-code-branch">MAIN</span>
          </div>
          <code>
            <span><b>01</b> const action = agent.next();</span>
            <span><b>02</b> const decision = policy.check(action);</span>
            <span><b>03</b> await audit.record(decision);</span>
          </code>
        </div>
      </div>

      <figcaption className="hero-visual-footer">
        <span><i aria-hidden="true" /> WORKING ACROSS SOFTWARE, AI & DATA</span>
        <span>GHAZIABAD, INDIA <b>·</b> 2026</span>
      </figcaption>
    </figure>
  );
};

export default HeroVisual;
