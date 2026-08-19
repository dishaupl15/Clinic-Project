import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

const SCENARIOS = [
  {
    question: 'What is the consultation fee?',
    route: 'ai',
    category: 'Pricing',
    answer: 'The consultation is ₹1,500. Shall I book you in?',
    label: 'Clinic information',
  },
  {
    question: 'Do you have Saturday morning slots?',
    route: 'ai',
    category: 'Availability',
    answer: 'Yes — 9:30 AM and 11:00 AM are open this Saturday.',
    label: 'Availability',
  },
  {
    question: "I've been having chest pain for 3 days.",
    route: 'human',
    category: 'Clinical',
    answer: 'Connecting you with our clinical team right away.',
    label: 'Human handoff',
  },
  {
    question: "I'd like to raise a complaint about my last visit.",
    route: 'human',
    category: 'Sensitive',
    answer: "I'm connecting you to a team member who can help.",
    label: 'Human handoff',
  },
]

export default function HumanHandoff() {
  const [sectionRef, inView] = useInView(0.1)
  const [active, setActive] = useState(0)
  const [phase, setPhase] = useState(0)  // 0=question, 1=decision, 2=response
  const timerRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    setPhase(0)
    clearTimeout(timerRef.current)
    const decisionTimer = setTimeout(() => setPhase(1), 600)
    const responseTimer = setTimeout(() => setPhase(2), 1400)
    timerRef.current = responseTimer
    return () => {
      clearTimeout(decisionTimer)
      clearTimeout(responseTimer)
    }
  }, [active, inView])

  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => {
      setActive(a => (a + 1) % SCENARIOS.length)
      setPhase(0)
    }, 6500)
    return () => clearInterval(t)
  }, [inView])

  const scenario = SCENARIOS[active]
  const isHuman  = scenario.route === 'human'

  return (
    <>
      <style>{`
        @keyframes phaseIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes lineGrow {
          from { height: 0; }
          to   { height: 32px; }
        }
        @keyframes handoffPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(167,71,61,0.15); }
          50%     { box-shadow: 0 0 0 8px rgba(167,71,61,0); }
        }
      `}</style>

      <section
        ref={sectionRef}
        style={{ background: 'var(--color-bg)', padding: '112px 0', overflow: 'hidden' }}
      >
        {/* Top rule */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)',
        }} />

        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '80px', alignItems: 'start',
          }} className="handoff-main">

            {/* ── Left: editorial copy ── */}
            <div style={{
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}>
              <p className="text-label" style={{ marginBottom: '16px' }}>Human + AI balance</p>
              <h2 style={{
                fontFamily: 'var(--font-sans)', fontWeight: 800,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                lineHeight: 1.08, letterSpacing: '-0.035em',
                color: 'var(--color-black)', margin: '0 0 20px',
              }}>
                Automation where it helps.<br />
                <span style={{ color: 'var(--color-muted)' }}>Humans where it matters.</span>
              </h2>
              <p style={{ color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.78, maxWidth: '420px', marginBottom: '40px' }}>
                Front Desk is designed to know its limits. Clinical questions, sensitive situations, and anything requiring judgment — these always go to your team. Instantly.
              </p>

              {/* Two columns: AI vs Team */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '36px' }}>
                {/* AI column */}
                <div style={{
                  background: 'var(--color-white)', borderRadius: '14px', padding: '22px',
                  border: '1px solid var(--color-border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: 'var(--color-gold)',
                    }} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-text)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      AI handles
                    </span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {['Pricing & fees', 'Appointment booking', 'Service information', 'Hours & locations', 'General FAQs', 'Reminders'].map((item, i) => (
                      <li key={i} style={{ fontSize: '0.8rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Team column */}
                <div style={{
                  background: 'var(--color-white)', borderRadius: '14px', padding: '22px',
                  border: '1px solid var(--color-border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: 'var(--color-muted)',
                    }} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-text)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      Team takes over
                    </span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {['Medical advice', 'Clinical queries', 'Emergency symptoms', 'Complaints', 'Prescriptions', 'Sensitive situations'].map((item, i) => (
                      <li key={i} style={{ fontSize: '0.8rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <circle cx="5" cy="5" r="4" stroke="var(--color-muted)" strokeWidth="1.2"/>
                          <path d="M5 3v2.5M5 7v.3" stroke="var(--color-muted)" strokeWidth="1.2" strokeLinecap="round"/>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* One-tap handover strip */}
              <div style={{
                background: 'var(--color-black)', borderRadius: '13px',
                padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '16px',
                border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'rgba(201,169,97,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2C5.7 2 3 4.7 3 8c0 1.2.35 2.3.95 3.23L3 15l3.87-.92A5.97 5.97 0 009 15c3.3 0 6-2.7 6-6s-2.7-6-6-6z" fill="var(--color-gold)"/>
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 3px', fontWeight: 700, color: 'var(--color-white)', fontSize: '0.875rem' }}>
                    One-tap takeover
                  </p>
                  <p style={{ margin: 0, color: 'rgba(251,250,246,0.45)', fontSize: '0.78rem', lineHeight: 1.5 }}>
                    Any team member can join a conversation instantly. The patient never notices the transition.
                  </p>
                </div>
              </div>
            </div>

            {/* ── Right: live decision flow ── */}
            <div style={{
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)',
              transition: 'opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease',
            }}>
              <p style={{
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase',
                color: 'var(--color-muted)', marginBottom: '24px',
              }}>
                Live decision flow
              </p>

              {/* Scenario selector dots */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '28px' }}>
                {SCENARIOS.map((_, i) => (
                  <button key={i} onClick={() => { setActive(i); setPhase(0) }} style={{
                    width: i === active ? '20px' : '6px',
                    height: '6px', borderRadius: '3px',
                    background: i === active ? 'var(--color-gold)' : 'var(--color-border)',
                    border: 'none', padding: 0, cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }} />
                ))}
              </div>

              {/* Flow diagram */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>

                {/* Patient message */}
                <div style={{
                  width: '100%', padding: '16px 20px',
                  background: 'var(--color-white)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  animation: 'phaseIn 0.4s ease both',
                }}>
                  <p style={{ margin: '0 0 4px', fontSize: '0.62rem', fontWeight: 700, color: 'var(--color-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Patient message
                  </p>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text)', lineHeight: 1.5, fontStyle: 'italic' }}>
                    "{scenario.question}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
                    <span style={{
                      fontSize: '0.62rem', fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                      background: isHuman ? 'rgba(167,71,61,0.08)' : 'rgba(201,169,97,0.1)',
                      color: isHuman ? 'var(--color-red)' : 'var(--color-gold-dark)',
                      border: `1px solid ${isHuman ? 'rgba(167,71,61,0.2)' : 'rgba(201,169,97,0.25)'}`,
                    }}>
                      {scenario.category}
                    </span>
                  </div>
                </div>

                {/* Connector line */}
                <div style={{
                  width: '1px', height: '24px',
                  background: 'var(--color-border)',
                  transition: 'background 0.3s',
                }} />

                {/* Decision node */}
                <div style={{
                  padding: '12px 20px',
                  background: 'var(--color-black)',
                  borderRadius: '100px',
                  display: 'flex', alignItems: 'center', gap: '10px',
                  opacity: phase >= 1 ? 1 : 0,
                  transform: phase >= 1 ? 'none' : 'scale(0.95)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: 'var(--color-gold)',
                    animation: 'statusPulse 2s ease-in-out infinite',
                  }} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-white)' }}>
                    Front Desk evaluating
                  </span>
                </div>

                {/* Branch connector */}
                <div style={{
                  width: '1px', height: '24px',
                  background: phase >= 1 ? (isHuman ? 'var(--color-red)' : 'var(--color-gold)') : 'var(--color-border)',
                  transition: 'background 0.4s 0.3s ease',
                  opacity: phase >= 1 ? 1 : 0.3,
                }} />

                {/* Response */}
                <div style={{
                  width: '100%', padding: '18px 20px',
                  background: isHuman ? 'rgba(167,71,61,0.04)' : 'rgba(201,169,97,0.06)',
                  border: `1.5px solid ${isHuman ? 'rgba(167,71,61,0.2)' : 'rgba(201,169,97,0.25)'}`,
                  borderRadius: '12px',
                  opacity: phase >= 2 ? 1 : 0,
                  transform: phase >= 2 ? 'none' : 'translateY(6px)',
                  transition: 'opacity 0.4s 0.6s ease, transform 0.4s 0.6s ease',
                  animation: isHuman && phase >= 2 ? 'handoffPulse 1.5s ease' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      background: isHuman ? 'var(--color-red)' : 'var(--color-gold)',
                    }} />
                    <span style={{
                      fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: isHuman ? 'var(--color-red)' : 'var(--color-gold-dark)',
                    }}>
                      {scenario.label}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text)', lineHeight: 1.5 }}>
                    {scenario.answer}
                  </p>
                  {isHuman && (
                    <div style={{
                      marginTop: '12px', paddingTop: '12px',
                      borderTop: '1px solid rgba(167,71,61,0.15)',
                      display: 'flex', alignItems: 'center', gap: '8px',
                    }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="4.5" r="2.5" stroke="var(--color-muted)" strokeWidth="1.2"/>
                        <path d="M1.5 13c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="var(--color-muted)" strokeWidth="1.2" strokeLinecap="round"/>
                      </svg>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                        Your clinical team takes this conversation
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Reassurance note */}
              <p style={{
                marginTop: '24px', fontSize: '0.78rem', color: 'var(--color-muted)',
                lineHeight: 1.65, textAlign: 'center', fontStyle: 'italic',
              }}>
                "We are not replacing your staff — we are helping them focus on what matters."
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .handoff-main { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </>
  )
}
