import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

const PRINCIPLES = [
  {
    num: '01',
    title: 'Human oversight, always',
    body: 'Every conversation can be taken over by your staff in one tap. Front Desk never acts autonomously on sensitive or clinical matters — that decision always stays with your team.',
    indicator: 'Clinic-controlled',
  },
  {
    num: '02',
    title: 'Your information, your answers',
    body: 'Front Desk only knows what you tell it. It draws from your real price lists, service descriptions and staff information — not generic internet data or hallucinated facts.',
    indicator: 'Source-verified',
  },
  {
    num: '03',
    title: 'Transparent handoff',
    body: 'When a conversation is escalated, the transition is immediate and clearly communicated. No pretending, no delays — the patient knows a human will respond.',
    indicator: 'Visible to patient',
  },
  {
    num: '04',
    title: 'Branch-aware responses',
    body: 'Each branch operates independently — its own hours, availability and staff. Patients always receive information specific to the location they are contacting.',
    indicator: 'Location-specific',
  },
  {
    num: '05',
    title: 'Controlled knowledge base',
    body: "You decide what Front Desk knows and what it does not. Clinical topics can be explicitly excluded from AI responses. You remain in control of the product's behavior.",
    indicator: 'Admin-configured',
  },
  {
    num: '06',
    title: 'Staff takeover in one tap',
    body: 'Any authorised team member can join a conversation instantly — mid-message, if needed. The platform is designed for collaboration between AI and your clinical staff.',
    indicator: 'Instant access',
  },
]

const METRICS = [
  { value: '01', label: 'Trusted source of clinic information' },
  { value: '01', label: 'Conversation handoff path' },
  { value: '24/7', label: 'Patient access to routine answers' },
  { value: '∞', label: 'Room for your team to take over' },
]

export default function TrustSection() {
  const [sectionRef, inView] = useInView(0.08)

  return (
    <section
      ref={sectionRef}
      style={{ background: 'var(--color-white)', padding: '112px 0' }}
    >
      <div className="container">

        {/* ── Section header ── */}
        <div style={{
          maxWidth: '600px', marginBottom: '72px',
          opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <p className="text-label" style={{ marginBottom: '14px' }}>Design philosophy</p>
          <h2 style={{
            fontFamily: 'var(--font-sans)', fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.9rem)',
            lineHeight: 1.08, letterSpacing: '-0.035em',
            color: 'var(--color-black)', margin: '0 0 18px',
          }}>
            Designed to stay within<br />your clinic's boundaries.
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.78 }}>
            Front Desk is not a general-purpose AI. It is a focused tool, built specifically for clinic communication — with deliberate constraints that keep your team in control.
          </p>
        </div>

        {/* ── Principles grid ── */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1px', background: 'var(--color-border)',
          border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden',
          marginBottom: '72px',
        }} className="trust-principles">
          {PRINCIPLES.map((p, i) => (
            <div key={i} style={{
              background: 'var(--color-white)',
              padding: '32px 28px',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(16px)',
              transition: `opacity 0.6s ${i * 0.07}s ease, transform 0.6s ${i * 0.07}s ease`,
              position: 'relative',
            }}>
              {/* Number */}
              <p style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700,
                color: 'var(--color-gold)', letterSpacing: '0.06em',
                margin: '0 0 14px',
              }}>
                {p.num}
              </p>
              <h3 style={{
                fontFamily: 'var(--font-sans)', fontWeight: 700,
                fontSize: '0.975rem', lineHeight: 1.3, letterSpacing: '-0.02em',
                color: 'var(--color-black)', margin: '0 0 10px',
              }}>
                {p.title}
              </h3>
              <p style={{
                margin: '0 0 16px', fontSize: '0.82rem', lineHeight: 1.72,
                color: 'var(--color-muted)',
              }}>
                {p.body}
              </p>
              {/* Indicator pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                background: 'var(--color-surface)',
                padding: '3px 10px', borderRadius: '100px',
                border: '1px solid var(--color-border)',
              }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-gold)' }} />
                <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--color-muted)' }}>
                  {p.indicator}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Metrics row ── */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1px', background: 'var(--color-border)',
          border: '1px solid var(--color-border)', borderRadius: '14px', overflow: 'hidden',
          opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.7s 0.4s ease, transform 0.7s 0.4s ease',
        }} className="trust-metrics">
          {METRICS.map((m, i) => (
            <div key={i} style={{
              background: 'var(--color-bg)', padding: '28px 24px', textAlign: 'center',
            }}>
              <p style={{
                fontFamily: 'var(--font-sans)', fontWeight: 800,
                fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                color: 'var(--color-black)', letterSpacing: '-0.05em', lineHeight: 1, margin: '0 0 6px',
              }}>
                {m.value}
              </p>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--color-muted)', lineHeight: 1.5 }}>
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Compatibility strip ── */}
        <div style={{
          marginTop: '48px', display: 'flex', alignItems: 'center',
          gap: '12px', flexWrap: 'wrap',
          opacity: inView ? 1 : 0, transition: 'opacity 0.7s 0.55s ease',
        }}>
          <span style={{
            fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--color-muted)', flexShrink: 0,
          }}>
            Works with
          </span>
          {[
            { label: 'WhatsApp Business' },
            { label: 'Facebook Messenger' },
            { label: 'Multi-branch clinics' },
            { label: 'No developer needed' },
          ].map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '7px 14px',
              background: 'var(--color-white)',
              border: '1px solid var(--color-border)',
              borderRadius: '100px',
            }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-gold)' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--color-text)' }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .trust-principles { grid-template-columns: repeat(2, 1fr) !important; }
          .trust-metrics    { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .trust-principles { grid-template-columns: 1fr !important; }
          .trust-metrics    { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
