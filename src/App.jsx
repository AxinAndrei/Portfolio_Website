import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import AnimatedSection from './components/AnimatedSection'
import { useActiveSection } from './hooks/useActiveSection'
import './App.css'

const NAV_SECTIONS = ['about', 'skills', 'experience', 'projects', 'education', 'contact']

function App() {
  const active = useActiveSection(NAV_SECTIONS)

  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-logo">AA</span>
        <ul className="nav-links">
          {NAV_SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'nav-active' : ''}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Hero />

      <AnimatedSection><About /></AnimatedSection>
      <AnimatedSection><Skills /></AnimatedSection>
      <AnimatedSection><Experience /></AnimatedSection>
      <AnimatedSection><Projects /></AnimatedSection>
      <AnimatedSection><Education /></AnimatedSection>
      <AnimatedSection><Contact /></AnimatedSection>

      <footer className="footer">
        <p>© 2026 Andrei Axin · Built with React + Vite</p>
      </footer>
    </div>
  )
}

export default App
