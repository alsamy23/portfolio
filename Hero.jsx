import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(232,213,163,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(232,213,163,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(232,213,163,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Vertical line accent */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        style={{
          position: 'absolute',
          left: '2rem',
          top: '15%',
          width: '1px',
          height: '60%',
          background: 'linear-gradient(to bottom, transparent, var(--gold-deep), transparent)',
          transformOrigin: 'top',
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="container"
        css={{ maxWidth: '1200px', margin: '0 auto', padding: '8rem 2rem 4rem' }}
      >
        <div style={{ maxWidth: '900px' }}>
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              color: 'var(--gold)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ width: '32px', height: '1px', background: 'var(--gold)', display: 'inline-block' }} />
            Physical Education Specialist
          </motion.p>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(4rem, 10vw, 9rem)',
              lineHeight: 0.92,
              letterSpacing: '0.01em',
              marginBottom: '1.5rem',
            }}
          >
            <span style={{ display: 'block', color: 'var(--white)' }}>LURTHA</span>
            <span style={{ display: 'block', color: 'var(--gold)', WebkitTextStroke: '1px var(--gold)', WebkitTextFillColor: 'transparent' }}>SAMY</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            style={{
              fontSize: '1.05rem',
              color: 'var(--slate-light)',
              maxWidth: '480px',
              lineHeight: 1.8,
              marginBottom: '3rem',
            }}
          >
            Transforming athletes and communities through evidence-based fitness, sports coaching, and lifetime wellness education.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '0.85rem 2rem',
                background: 'var(--gold)',
                color: 'var(--ink)',
                border: 'none',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.target.style.background = 'var(--gold-deep)'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.target.style.background = 'var(--gold)'; e.target.style.transform = 'translateY(0)' }}
            >
              Get in Touch
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                padding: '0.85rem 2rem',
                background: 'transparent',
                color: 'var(--white)',
                border: '1px solid rgba(232,213,163,0.3)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.color = 'var(--gold)' }}
              onMouseLeave={e => { e.target.style.borderColor = 'rgba(232,213,163,0.3)'; e.target.style.color = 'var(--white)' }}
            >
              View Services
            </button>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            marginTop: '6rem',
            display: 'flex',
            gap: '3rem',
            flexWrap: 'wrap',
            borderTop: '1px solid rgba(232,213,163,0.1)',
            paddingTop: '2rem',
          }}
        >
          {[
            { num: '10+', label: 'Years Experience' },
            { num: '500+', label: 'Athletes Trained' },
            { num: '15+', label: 'Sports Disciplines' },
            { num: '3', label: 'National Awards' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--gold)', lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.35rem' }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--slate)',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          writingMode: 'vertical-rl',
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--gold-deep), transparent)' }}
        />
        Scroll
      </motion.div>
    </section>
  )
}
