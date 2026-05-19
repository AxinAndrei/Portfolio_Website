import './Education.css'

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    school: 'Facultatea de Automatica, Calculatoare, Inginerie Electrica si Electronica',
    location: 'Galati, Romania',
    period: 'Oct 2020 – Jul 2024',
  },
]

const certifications = [
  {
    name: 'Intel Software Quality White Belt',
    issuer: 'Intel Corporation',
    date: 'Sep 2024',
  },
  {
    name: 'Defect Management',
    issuer: 'Intel Corporation',
    date: 'Sep 2024',
  },
  {
    name: 'Communications Excellence',
    issuer: 'Intel Corporation',
    date: 'Jan 2025',
  },
]

function Education() {
  return (
    <section id="education">
      <h2>Education & Certifications</h2>
      <div className="edu-grid">
        <div className="edu-col">
          <h3 className="edu-col-title">Education</h3>
          {education.map((e) => (
            <div key={e.degree} className="edu-card">
              <div className="edu-icon">🎓</div>
              <div>
                <p className="edu-degree">{e.degree}</p>
                <p className="edu-school">{e.school}</p>
                <p className="edu-meta">{e.location} · {e.period}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="cert-col">
          <h3 className="edu-col-title">Certifications</h3>
          <div className="cert-list">
            {certifications.map((c) => (
              <div key={c.name} className="cert-card">
                <div className="cert-badge">✓</div>
                <div>
                  <p className="cert-name">{c.name}</p>
                  <p className="cert-meta">{c.issuer} · {c.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
