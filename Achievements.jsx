import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const achievements = [
  {
    year: '2023',
    title: 'Best Physical Educator Award',
    org: 'Tamil Nadu Sports Authority',
    type: 'Award',
  },
  {
    year: '2022',
    title: 'State Level Athletics Coach Certification',
    org: 'Athletics Federation of India',
    type: 'Certification',
  },
  {
    year: '2021',
    title: 'Community Health Champion',
    org: 'Coimbatore Municipal Corporation',
    type: 'Recognition',
  },
  {
    year: '2020',
    title: 'Master of Physical Education (M.P.Ed)',
    org: 'Bharathiar University',
    type: 'Degree',
  },
  {
    year: '2019',
    title: 'Sports Science Research Publication',
    org: 'Journal of Physical Education Research',
    type: 'Publication',
  },
  {
    year: '2018',
    title: 'National Youth Fitness Programme Lead',
    org: 'Ministry of Youth Affairs & Sports',
    type: 'Leadership',
  },
]

const typeColor = {
  Award: '#e8d5a3',
  Certification: '#c9a96e',
  Recognition: '#a08050',
  Degree: '#e8d5a3',
  Publication: '#c9a96e',
  Leadership: '#e8d5a3',
}

export default function Achievements() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="achievements" className="section-pad" style={{ background: 'var(--ink)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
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
            Achievements
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            lineHeight: 0.95,
            color: 'var(--white)',
          }}>
            MILESTONES &<br />
            <span style={{ color: 'var(--gold)' }}>RECOGNITION</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '80px',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(232,213,163,0.2), transparent)',
          }} />

          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                display: 'flex',
                gap: '2.5rem',
                alignItems: 'flex-start',
                marginBottom: '2rem',
                paddingBottom: '2rem',
                borderBottom: i < achievements.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
            >
              {/* Year */}
              <div style={{
                minWidth: '80px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                color: 'var(--gold-deep)',
                paddingTop: '0.15rem',
                textAlign: 'right',
              }}>{a.year}</div>

              {/* Dot */}
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--gold)',
                marginTop: '0.35rem',
                flexShrink: 0,
                boxShadow: '0 0 12px rgba(232,213,163,0.3)',
              }} />

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    color: 'var(--white)',
                    letterSpacing: '0.02em',
                    lineHeight: 1.2,
                  }}>{a.title.toUpperCase()}</h3>
                  <span style={{
                    fontSize: '0.62rem',
                    color: typeColor[a.type] || 'var(--gold)',
                    border: `1px solid ${typeColor[a.type] || 'var(--gold)'}44`,
                    padding: '0.2rem 0.6rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                    marginTop: '0.25rem',
                  }}>{a.type}</span>
                </div>
                <p style={{
                  color: 'var(--slate)',
                  fontSize: '0.83rem',
                  marginTop: '0.35rem',
                  letterSpacing: '0.03em',
                }}>{a.org}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
