import './Skills.css'

const skillCategories = [
  {
    category: 'Automation',
    icon: '⚙️',
    skills: ['Python (Advanced)', 'Selenium WebDriver', 'Pytest', 'Requests'],
  },
  {
    category: 'Testing',
    icon: '🔍',
    skills: ['UI Test Automation', 'API Test Automation', 'Manual Testing', 'REST API (CRUD)', 'Test Case Design', 'Defect Analysis'],
  },
  {
    category: 'Development',
    icon: '💻',
    skills: ['C#', 'Unity', 'Visual Studio', 'VS Code'],
  },
  {
    category: 'DevOps & Tools',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'JIRA', 'Simics', 'CI/CD-ready test structures'],
  },
  {
    category: 'Operating Systems',
    icon: '🖥️',
    skills: ['Linux', 'Windows'],
  },
  {
    category: 'Languages',
    icon: '🌐',
    skills: ['Romanian (Native)', 'English (Advanced)', 'Spanish (Intermediate)', 'French (Intermediate)'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skill-category">
            <div className="skill-category-header">
              <span className="skill-icon">{cat.icon}</span>
              <h3>{cat.category}</h3>
            </div>
            <div className="skill-tags">
              {cat.skills.map((s) => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
