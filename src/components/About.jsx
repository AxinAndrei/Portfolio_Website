import './About.css'

function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a motivated and detail-oriented QA Engineer with hands-on experience in automated
            testing, debugging, and quality assurance at <strong>Intel Corporation</strong>. I specialize
            in building scalable test frameworks using Python, Selenium, and Pytest — covering both
            UI and API automation.
          </p>
          <p>
            During my time at Intel, I worked on Slim Bootloader validation across hardware and Simics
            emulated environments, developed 20+ automation scripts, and collaborated directly with
            firmware developers to resolve defects efficiently.
          </p>
          <p>
            Outside of QA, I enjoy game development in Unity and competitive chess — a hobby that
            sharpens my analytical thinking and precision under pressure.
          </p>
          <div className="about-highlights">
            <div className="highlight">
              <span className="highlight-icon">♟</span>
              <span>National-level competitive chess player</span>
            </div>
            <div className="highlight">
              <span className="highlight-icon">🌍</span>
              <span>Romanian · English · Spanish · French</span>
            </div>
            <div className="highlight">
              <span className="highlight-icon">🔍</span>
              <span>Open to remote & relocation opportunities</span>
            </div>
          </div>
        </div>
        <div className="about-stats-col">
          <div className="stat-card">
            <span className="stat-number">20+</span>
            <span className="stat-label">Automation Scripts</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">5+</span>
            <span className="stat-label">Feature Areas</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">20+</span>
            <span className="stat-label">Project Releases</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">3</span>
            <span className="stat-label">Intel Certifications</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
