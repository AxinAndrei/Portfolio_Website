import './Experience.css'

const experience = [
  {
    role: 'Software Validation Engineer',
    company: 'Intel Corporation',
    period: 'Jun 2024 – Sep 2025',
    location: 'Galati, Romania · Fixed-term contract',
    bullets: [
      'Developed and maintained 20+ Python automation scripts for Slim Bootloader (SBL) features — boot flow, GPIO, memory training, fastboot, and firmware update — covering 5+ feature areas.',
      'Created 10+ manual test cases based on SBL requirements; executed them on physical hardware and Simics emulated environments across 20+ project releases.',
      'Performed hardware validation and system bring-up: platform setup, MCU/OS updates, CPU swaps, and module configurations.',
      'Analyzed UART logs to investigate defects; collaborated directly with SBL developers to reproduce and resolve issues, reducing average defect turnaround time.',
      'Continuously extended test coverage for newly supported SBL features, improving automated regression suite completeness.',
      'Utilized Git and JIRA for version control, issue tracking, and test management.',
    ],
  },
]

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <div key={job.company} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="job-header">
                <div>
                  <h3 className="job-role">{job.role}</h3>
                  <p className="job-company">{job.company}</p>
                  <p className="job-location">{job.location}</p>
                </div>
                <span className="job-period">{job.period}</span>
              </div>
              <ul className="job-bullets">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
