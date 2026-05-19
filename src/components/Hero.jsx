import { useTypewriter } from '../hooks/useTypewriter'
import { useInView } from '../hooks/useInView'
import profilePhoto from '../assets/Profile.jpg'
import './Hero.css'

const roles = [
  'QA Automation Engineer',
  'Software Validation Engineer',
  'Python Developer',
  'Test Framework Builder',
]

function Hero() {
  const typed = useTypewriter(roles, { speed: 75, deleteSpeed: 45, pause: 2000 })
  const [ref, inView] = useInView()

  return (
    <section className={`hero-section fade-up ${inView ? 'is-visible' : ''}`} ref={ref}>
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Andrei Axin</h1>
        <p className="hero-title">
          <span className="typewriter">{typed}</span>
          <span className="cursor">|</span>
        </p>
        <div className="hero-meta">
          <span className="hero-tag">📍 Galati, Romania</span>
          <span className="hero-tag">🌍 Open to Remote</span>
          <span className="hero-tag">✈️ Open to Relocate</span>
        </div>
        <p className="hero-desc">
          Building scalable test frameworks and ensuring software quality through automation,
          precision, and systematic thinking.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Get in Touch</a>
          <a
            href="/Axin_Andrei_CV.pdf"
            download="Axin_Andrei_CV.pdf"
            className="btn-download"
            title="Download CV"
          >
            ↓ Download CV
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-avatar">
          <img src={profilePhoto} alt="Andrei Axin" />
        </div>
        <div className="hero-float-tag tag-1">Python</div>
        <div className="hero-float-tag tag-2">Selenium</div>
        <div className="hero-float-tag tag-3">Pytest</div>
        <div className="hero-float-tag tag-4">CI/CD</div>
      </div>
    </section>
  )
}

export default Hero
