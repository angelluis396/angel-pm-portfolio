import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { useTheme } from './hooks/useTheme'
import myPhoto from './assets/profilePic.jpeg'
import './styles/global.css'

// To use your profile photo, uncomment the line below and update the path:
// import myPhoto from './assets/your-photo.jpg'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div className="container">
      <Nav theme={theme} onToggleTheme={toggle} />
      {/* To use your photo: import myPhoto from './assets/your-photo.jpg' and pass photo={myPhoto} */}
      <Hero photo={myPhoto} />
      <Projects />
      <About />
      <Skills />
      <Contact />
      <footer style={{
        borderTop: '0.5px solid var(--border)',
        padding: '20px 0 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '16px',
      }}>
        <span style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
          © 2026 — Angel Alicea, Technical Product Manager
        </span>
        <span style={{ fontSize: '10px', color: 'var(--teal-dim)', letterSpacing: '0.08em' }}>
          Perpetual Problem Solver
        </span>
      </footer>
    </div>
  )
}
