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

const JOURNEY_STEPS = [
  { num: '01', title: 'Clinic information',    body: 'Add your services, team and branch details.' },
  { num: '02', title: 'Services & pricing',    body: 'Upload your price list and treatment menu.' },
  { num: '03', title: 'Branch configuration',  body: 'Set hours, availability and routing per location.' },
  { num: '04', title: 'Staff onboarding',      body: 'Invite your team and configure takeover access.' },
  { num: '05', title: 'Go live',               body: 'Front Desk starts answering from day one.' },
]

const INCLUDES = [
  'WhatsApp + Messenger integration',
  'Up to 3 clinic branches',
  'Unlimited patient conversations',
  'Appointment booking and reminders',
  'Human takeover — one tap',
  'Knowledge base (your content)',
  'Analytics dashboard',
  'Priority support',
]

export default function PricingSection() {
  const [sectionRef, inView] = useInView(0.1)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    let frame = 0
    const updateProgress = () => {
      const rect = sectionRef.current?.getBoundingClientRect()
      if (!rect) return
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)))
      setActiveStep(Math.min(JOURNEY_STEPS.length - 1, Math.floor(progress * JOURNEY_STEPS.length)))
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress)
    }
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [inView, sectionRef])

  return (
    <>
      <style>{`
        @keyframes progressLine {
          from { width: 0; }
          to   { width: 100%; }
        }
      `}</style>

      <section
        id="trial"
        ref={sectionRef}
        style={{ background: 'var(--color-bg)', padding: '112px 0' }}
      >
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '80px', alignItems: 'start',
          }} className="pricing-main">

            {/* ── Left: offer ── */}
            <div style={{
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <p className="text-label" style={{ marginBottom: '14px' }}>Pricing</p>
              <h2 style={{
                fontFamily: 'var(--font-sans)', fontWeight: 800,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                lineHeight: 1.08, letterSpacing: '-0.035em',
                color: 'var(--color-black)', margin: '0 0 12px',
              }}>
                30 days free.<br />No credit card.
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.78, maxWidth: '400px', marginBottom: '36px' }}>
                Full access to every feature from day one. See it working in your clinic before you decide.
              </p>

              {/* Pricing card */}
              <div style={{
                background: 'var(--color-black)', borderRadius: '18px', padding: '36px',
                border: '1px solid rgba(201,169,97,0.2)',
                boxShadow: '0 24px 64px rgba(10,10,11,0.18)',
                marginBottom: '24px',
              }}>
                {/* Trial badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  background: 'rgba(201,169,97,0.1)', border: '1px solid rgba(201,169,97,0.22)',
                  borderRadius: '100px', padding: '5px 12px', marginBottom: '24px',
                }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-gold)' }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-gold)', letterSpacing: '0.06em' }}>
                    30-DAY FREE TRIAL
                  </span>
                </div>

                {/* Price */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 600, color: 'rgba(251,250,246,0.5)', paddingTop: '8px' }}>AED</span>
                    <span style={{
                      fontFamily: 'var(--font-sans)', fontWeight: 800,
                      fontSize: '3.2rem', color: 'var(--color-white)', lineHeight: 1, letterSpacing: '-0.05em',
                    }}>699</span>
                    <span style={{ fontSize: '0.875rem', color: 'rgba(251,250,246,0.45)', paddingTop: '28px' }}>/month</span>
                  </div>
                  <p style={{ margin: '6px 0 0', color: 'rgba(251,250,246,0.4)', fontSize: '0.82rem' }}>
                    After trial — cancel any time
                  </p>
                </div>

                {/* Features */}
                <div style={{
                  borderTop: '1px solid rgba(255,255,255,0.07)',
                  paddingTop: '24px', marginBottom: '28px',
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
                }}>
                  {INCLUDES.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: '1px' }}>
                        <path d="M2 7l3.5 3.5L12 4" stroke="var(--color-gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span style={{ fontSize: '0.78rem', color: 'rgba(251,250,246,0.65)', lineHeight: 1.45 }}>{f}</span>
                    </div>
                  ))}
                </div>

                <a href="#" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem' }}>
                  Start free trial — no card required
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>

              {/* Enterprise note */}
              <div style={{
                background: 'var(--color-white)', borderRadius: '12px', padding: '18px 20px',
                border: '1px solid var(--color-border)',
                display: 'flex', alignItems: 'center', gap: '14px',
              }}>
                <div>
                  <p style={{ margin: '0 0 3px', fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text)' }}>
                    Multi-specialty or enterprise?
                  </p>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--color-muted)' }}>
                    Custom pricing for clinic networks, unlimited branches, SLA support, white-label option.
                  </p>
                </div>
                <a href="mailto:hello@frontdesk.ai" style={{
                  flexShrink: 0, fontSize: '0.78rem', fontWeight: 700,
                  color: 'var(--color-text)', textDecoration: 'none',
                  padding: '8px 14px', borderRadius: '8px',
                  border: '1px solid var(--color-border)', background: 'var(--color-bg)',
                  transition: 'border-color 0.2s ease',
                }}>
                  Contact us
                </a>
              </div>
            </div>

            {/* ── Right: setup journey ── */}
            <div style={{
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)',
              transition: 'opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease',
            }}>
              <p style={{
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.13em',
                textTransform: 'uppercase', color: 'var(--color-muted)', marginBottom: '24px',
              }}>
                From signup to live — your journey
              </p>

              {/* Progress line */}
              <div style={{ position: 'relative', marginBottom: '36px' }}>
                {/* Base track */}
                <div style={{
                  height: '2px', background: 'var(--color-border)', borderRadius: '2px',
                  marginBottom: '0',
                }} />
                {/* Animated fill */}
                <div style={{
                  position: 'absolute', top: 0, left: 0,
                  height: '2px', borderRadius: '2px',
                  background: 'linear-gradient(90deg, var(--color-gold), rgba(201,169,97,0.4))',
                  width: '100%',
                  transform: `scaleX(${(activeStep + 1) / JOURNEY_STEPS.length})`,
                  transformOrigin: 'left center',
                  transition: 'transform 0.7s cubic-bezier(.22,1,.36,1)',
                }} />
              </div>

              {/* Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {JOURNEY_STEPS.map((step, i) => {
                  const isActive = i === activeStep
                  const isPast   = i < activeStep
                  return (
                    <div
                      key={i}
                      onClick={() => setActiveStep(i)}
                      style={{
                        display: 'flex', alignItems: 'flex-start', gap: '16px',
                        padding: '18px 20px', borderRadius: '12px',
                        background: isActive ? 'var(--color-white)' : 'transparent',
                        border: `1px solid ${isActive ? 'var(--color-border)' : 'transparent'}`,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
                      }}
                    >
                      {/* Step number / check */}
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                        background: isPast ? 'var(--color-gold)' : isActive ? 'var(--color-black)' : 'var(--color-surface)',
                        border: `1.5px solid ${isPast ? 'var(--color-gold)' : isActive ? 'var(--color-black)' : 'var(--color-border)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.3s ease',
                      }}>
                        {isPast ? (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="var(--color-black)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        ) : (
                          <span style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 700,
                            color: isActive ? 'var(--color-gold)' : 'var(--color-muted)',
                          }}>
                            {step.num}
                          </span>
                        )}
                      </div>
                      <div style={{ flex: 1, paddingTop: '5px' }}>
                        <p style={{
                          margin: '0 0 4px', fontWeight: isActive ? 700 : 500,
                          fontSize: '0.9rem',
                          color: isActive ? 'var(--color-black)' : isPast ? 'var(--color-muted)' : 'var(--color-muted)',
                          transition: 'color 0.3s ease',
                        }}>
                          {step.title}
                        </p>
                        <p style={{
                          margin: 0, fontSize: '0.78rem', color: 'var(--color-muted)',
                          lineHeight: 1.5, opacity: isActive ? 1 : 0.6, transition: 'opacity 0.3s ease',
                        }}>
                          {step.body}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Timeline note */}
              <div style={{
                marginTop: '24px', padding: '16px 20px',
                background: 'rgba(201,169,97,0.06)',
                border: '1px solid rgba(201,169,97,0.18)',
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="var(--color-gold)" strokeWidth="1.2"/>
                  <path d="M8 4.5V8l2.5 2.5" stroke="var(--color-gold)" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.5 }}>
                  Most clinics go live within <strong style={{ color: 'var(--color-text)' }}>24 hours</strong> of signing up. Our onboarding team guides you through every step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .pricing-main { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </>
  )
}
