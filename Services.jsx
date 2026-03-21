import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const services = [
  {
    icon: '◈',
    title: 'Athletic Coaching',
    desc: 'Individualised training plans for student athletes, competitive players, and aspiring professionals across track, field, team sports, and combat disciplines.',
    tags: ['Track & Field', 'Team Sports', 'Combat Sports'],
  },
  {
    icon: '◇',
    title: 'Physical Education',
    desc: 'Structured PE curriculum design and delivery for schools and colleges — blending motor skill development, health literacy, and inclusive participation.',
    tags: ['Curriculum Design', 'School PE', 'Motor Skills'],
  },
  {
    icon: '◉',
    title: 'Fitness Programming',
    desc: 'Science-backed conditioning and strength programmes tailored for all fitness levels. From foundational movement to advanced performance training.',
    tags: ['Strength', 'Conditioning', 'Rehabilitation'],
  },
  {
    icon: '◎',
    title: 'Wellness Consulting',
    desc: 'Holistic wellness assessment covering nutrition basics, sleep hygiene, stress management, and lifestyle habits that compound over time for lasting health.',
    tags: ['Nutrition', 'Recovery', 'Lifestyle'],
  },
  {
    icon: '◐',
    title: 'Sports Psychology',
    desc: 'Mental skills training — goal-setting, concentration, pre-performance routines, and resilience techniques that give athletes the competitive edge.',
    tags: ['Focus', 'Resilience', 'Mindset'],
  },
  {
    icon: '◑',
    title: 'Camps & Workshops',
    desc: 'Intensive multi-day sports camps and community workshops designed to inspire youth, develop skills rapidly, and build lasting athletic communities.',
    tags: ['Youth Camps', 'Community', 'Workshops'],
  },
]

export default function Services() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="services" className="section-pad" style={{ background: 'var(--ink-soft)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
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
              Services
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 0.95,
              color: 'var(--white)',
            }}>
              WHAT I<br />
              <span style={{ color: 'var(--gold)' }}>OFFER</span>
            </h2>
          </div>
          <p style={{ color: 'var(--slate)', fontSize: '0.88rem', maxWidth: '320px', lineHeight: 1.8 }}>
            Every service is personalised, evidence-based, and designed to deliver measurable results.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'rgba(232,213,163,0.1)',
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                background: 'var(--ink-soft)',
                padding: '2.25rem',
                transition: 'background 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--ink-muted)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ink-soft)'}
            >
              {/* Icon */}
              <div style={{
                fontSize: '1.5rem',
                color: 'var(--gold)',
                marginBottom: '1.25rem',
                lineHeight: 1,
              }}>{s.icon}</div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.4rem',
                color: 'var(--white)',
                marginBottom: '0.85rem',
                letterSpacing: '0.02em',
              }}>{s.title.toUpperCase()}</h3>

              <p style={{
                color: 'var(--slate)',
                fontSize: '0.85rem',
                lineHeight: 1.85,
                marginBottom: '1.5rem',
              }}>{s.desc}</p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {s.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '0.65rem',
                    color: 'var(--gold-deep)',
                    border: '1px solid rgba(201,169,110,0.25)',
                    padding: '0.25rem 0.6rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #services [style*="grid-template-columns: repeat(3"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 580px) {
          #services [style*="grid-template-columns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
