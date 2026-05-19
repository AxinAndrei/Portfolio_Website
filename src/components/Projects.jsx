import './Projects.css'

const projects = [
  {
    title: 'QA Automation Framework',
    desc: 'Scalable test framework covering UI and API automation using Python, Selenium WebDriver, Pytest, and Requests. Implements Page Object Model (POM) and full REST API CRUD scenarios.',
    tags: ['Python', 'Selenium', 'Pytest', 'Requests', 'POM', 'CI/CD'],
    highlights: [
      'UI automation with Page Object Model for maintainability',
      'REST API CRUD testing (GET, POST, PUT, DELETE) with positive & negative cases',
      'HTML reports, logs, and screenshot capture on failure',
      'Structured for CI/CD readiness',
    ],
    githubUrl: 'https://github.com/andreiaxin',
  },
  {
    title: '3D Chess Multiplayer Game',
    desc: 'Complete 3D multiplayer chess game built in Unity with peer-to-peer play via direct IP. Full chess logic with check, checkmate, and custom shaders for visual effects.',
    tags: ['C#', 'Unity', 'ShaderLab', 'HLSL', 'Networking'],
    highlights: [
      'Full chess logic: valid moves, check, checkmate, board state management',
      'Peer-to-peer multiplayer via direct IP connection',
      'Animated 3D pieces with ShaderLab / HLSL visual effects',
      'Interactive board designed from scratch',
    ],
    githubUrl: 'https://github.com/andreiaxin',
  },
]

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((p) => (
          <div key={p.title} className="project-card">
            <div className="project-header">
              <div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
              </div>
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="project-github"
                aria-label="GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            </div>
            <ul className="project-highlights">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="project-tags">
              {p.tags.map((t) => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
