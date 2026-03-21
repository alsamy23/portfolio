import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { useState } from 'react'

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production: connect to a form service (Formspree, EmailJS, etc.)
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(232,213,163,0.15)',
    color: 'var(--white)',
    padding: '0.9rem 1.1rem',
    fontSize: '0.88rem',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  }

  return (
    <section id="contact" className="section-pad" style={{ background: 'var(--ink-soft)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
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
              Contact
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 0.95,
              color: 'var(--white)',
              marginBottom: '1.5rem',
            }}>
              LET&apos;S BUILD<br />
              <span style={{ color: 'var(--gold)' }}>SOMETHING</span>
            </h2>
            <p style={{ color: 'var(--slate)', fontSize: '0.9rem', lineHeight: 1.85, marginBottom: '2.5rem' }}>
              Whether you&apos;re an athlete seeking coaching, a school looking for a PE specialist, or an organisation planning a wellness programme — reach out and let&apos;s talk.
            </p>

            {/* Contact details */}
            {[
              { label: 'Email', value: 'alsamy36@gmail.com', href: 'mailto:alsamy36@gmail.com' },
              { label: 'Phone', value: '+91 90046 29506', href: 'tel:+919004629506' },
              { label: 'Freelance', value: 'Subject Expert — Oswal Books Pvt. Ltd.', href: null },
              { label: 'Location', value: 'Coimbatore, Tamil Nadu, India', href: null },
            ].map(({ label, value, href }) => (
              <div key={label} style={{
                display: 'flex',
                gap: '1.5rem',
                marginBottom: '1.25rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}>
                <span style={{ color: 'var(--gold-deep)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', minWidth: '70px', paddingTop: '2px' }}>{label}</span>
                {href ? (
                  <a href={href} className="link-underline" style={{ color: 'var(--slate-light)', fontSize: '0.88rem', textDecoration: 'none' }}>{value}</a>
                ) : (
                  <span style={{ color: 'var(--slate-light)', fontSize: '0.88rem' }}>{value}</span>
                )}
              </div>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--slate)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,163,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(232,213,163,0.15)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'var(--slate)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,163,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(232,213,163,0.15)'}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: 'var(--slate)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can I help?"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(232,213,163,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(232,213,163,0.15)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'var(--slate)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your goals..."
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
                  onFocus={e => e.target.style.borderColor = 'rgba(232,213,163,0.5)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(232,213,163,0.15)'}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: '1rem 2rem',
                  background: sent ? 'rgba(232,213,163,0.15)' : 'var(--gold)',
                  color: sent ? 'var(--gold)' : 'var(--ink)',
                  border: sent ? '1px solid var(--gold)' : 'none',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  alignSelf: 'flex-start',
                }}
              >
                {sent ? '✓ Message Sent' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  )
}
