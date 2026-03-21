import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Philosophy from './components/Philosophy'
import Services from './components/Services'
import Achievements from './components/Achievements'
import Contact from './components/Contact'

function Footer() {
  return (
    <footer style={{
      background: 'var(--ink)',
      borderTop: '1px solid rgba(232,213,163,0.08)',
      padding: '2.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      maxWidth: '100%',
    }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.05em' }}>LS</span>
        <span style={{ color: 'var(--slate)', fontSize: '0.78rem', letterSpacing: '0.05em' }}>
          Freelance Subject Expert · Oswal Books Pvt. Ltd.
        </span>
      </div>
      <div style={{ color: 'var(--slate)', fontSize: '0.75rem', letterSpacing: '0.08em' }}>
        © {new Date().getFullYear()} Lurtha Samy. All rights reserved.
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="noise">
      <Navbar />
      <Hero />
      <About />
      <Philosophy />
      <Services />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  )
}
