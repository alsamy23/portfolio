import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" className="section-pad" style={{ background: 'var(--ink-soft)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          {/* Left: Image placeholder with geometry */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7 }}
            style={{ position: 'relative' }}
          >
            {/* Geometric frame */}
            <div style={{
              position: 'relative',
              aspectRatio: '3/4',
              maxWidth: '420px',
            }}>
              {/* Background rect */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                right: '-1rem',
                bottom: '-1rem',
                border: '1px solid rgba(232,213,163,0.15)',
              }} />
              {/* Main image area */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, #1a1a1a 0%, #111 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}>
                {/* Placeholder silhouette / monogram */}
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '8rem',
                  color: 'rgba(232,213,163,0.08)',
                  userSelect: 'none',
                }}>LS</div>
                {/* Corner accents */}
                {[
                  { top: 0, left: 0, borderTop: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' },
                  { top: 0, right: 0, borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' },
                  { bottom: 0, left: 0, borderBottom: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' },
                  { bottom: 0, right: 0, borderBottom: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' },
                ].map((style, i) => (
                  <div key={i} style={{
                    position: 'absolute',
                    width: '28px',
                    height: '28px',
                    ...style,
                  }} />
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              bottom: '2rem',
              right: '-2rem',
              background: 'var(--gold)',
              color: 'var(--ink)',
              padding: '1rem 1.25rem',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              lineHeight: 1.4,
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>M.P.Ed</div>
              <div style={{ textTransform: 'uppercase', fontSize: '0.65rem' }}>Certified Specialist</div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ duration: 0.7, delay: 0.2 }}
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
              About
            </p>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 0.95,
              marginBottom: '1.5rem',
              color: 'var(--white)',
            }}>
              BODY, MIND<br />
              <span style={{ color: 'var(--gold)' }}>& SPORT</span>
            </h2>

            <p style={{ color: 'var(--slate-light)', lineHeight: 1.9, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              With over a decade of dedicated practice in physical education, I have guided hundreds of students and athletes toward peak performance — not just in sport, but in life.
            </p>

            <p style={{ color: 'var(--slate)', lineHeight: 1.9, marginBottom: '2rem', fontSize: '0.9rem' }}>
              Holding a Master of Physical Education (M.P.Ed) and multiple certifications, my approach bridges scientific methodology with the human element of coaching — understanding that every body is different, every athlete has a unique story.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'Specialisation', value: 'Kinesiology & Sports Science' },
                { label: 'Location', value: 'Coimbatore, Tamil Nadu' },
                { label: 'Languages', value: 'Tamil, English, Hindi' },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <span style={{ color: 'var(--gold-deep)', fontSize: '0.78rem', letterSpacing: '0.08em', minWidth: '110px' }}>{label}</span>
                  <span style={{ color: 'var(--slate-light)', fontSize: '0.88rem' }}>{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .grid-col { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
