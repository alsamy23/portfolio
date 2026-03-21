import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const pillars = [
  {
    num: '01',
    title: 'Discipline',
    body: 'True performance is built on consistent, intentional practice. Discipline is the bridge between goals and achievement — the quiet power that separates champions from the rest.',
  },
  {
    num: '02',
    title: 'Science',
    body: 'Every programme I design is grounded in kinesiology, physiology, and sports psychology. Understanding the body at a cellular level unlocks results that intuition alone cannot reach.',
  },
  {
    num: '03',
    title: 'Humanity',
    body: 'Athletes are not machines. Recognising the emotional and psychological dimensions of sport is what transforms a good coach into a transformative one.',
  },
]

export default function Philosophy() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="philosophy" className="section-pad" style={{ background: 'var(--ink)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem' }}
        >
          <p style={{
            color: 'var(--gold)',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--gold)', display: 'inline-block' }} />
            Philosophy
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            lineHeight: 0.95,
            color: 'var(--white)',
          }}>
            THREE PILLARS<br />
            <span style={{ color: 'var(--gold)' }}>OF EXCELLENCE</span>
          </h2>
        </motion.div>

        {/* Pillars */}
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0' }}>
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                padding: '2.5rem',
                borderLeft: i === 0 ? '1px solid rgba(232,213,163,0.15)' : 'none',
                borderRight: '1px solid rgba(232,213,163,0.15)',
                borderTop: '1px solid rgba(232,213,163,0.15)',
                borderBottom: '1px solid rgba(232,213,163,0.15)',
                position: 'relative',
                transition: 'background 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(232,213,163,0.03)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Number */}
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '4rem',
                color: 'rgba(232,213,163,0.08)',
                lineHeight: 1,
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
              }}>{p.num}</div>

              {/* Accent line */}
              <div style={{
                width: '32px',
                height: '2px',
                background: 'var(--gold)',
                marginBottom: '1.5rem',
              }} />

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                color: 'var(--white)',
                marginBottom: '1rem',
                letterSpacing: '0.03em',
              }}>{p.title.toUpperCase()}</h3>

              <p style={{
                color: 'var(--slate)',
                lineHeight: 1.85,
                fontSize: '0.88rem',
              }}>{p.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          style={{
            marginTop: '4rem',
            padding: '2.5rem',
            borderLeft: '3px solid var(--gold)',
            background: 'rgba(232,213,163,0.03)',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 3vw, 2rem)',
            color: 'var(--white)',
            lineHeight: 1.3,
            letterSpacing: '0.02em',
          }}>
            "SPORT IS THE LANGUAGE THROUGH WHICH I TEACH LIFE."
          </p>
          <footer style={{ marginTop: '1rem', color: 'var(--gold-deep)', fontSize: '0.78rem', letterSpacing: '0.12em' }}>
            — LURTHA SAMY
          </footer>
        </motion.blockquote>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #philosophy [style*="grid-template-columns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
