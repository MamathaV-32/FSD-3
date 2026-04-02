import { useEffect } from 'react'
import Navigation from './components/Navigation.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'

function App() {
  useEffect(() => {
    const style = document.createElement('style')
    style.innerHTML = `
      .project-card {
        transition: transform 0.25s ease, box-shadow 0.25s ease;
      }
      .project-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.12);
      }
      .hero-badge {
        letter-spacing: 0.08em;
      }
      .nav-link:hover,
      .nav-link:focus {
        color: #0d6efd !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div className="bg-light text-dark">
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
