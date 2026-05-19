import { useInView } from '../hooks/useInView'

function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`fade-up ${inView ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

export default AnimatedSection
