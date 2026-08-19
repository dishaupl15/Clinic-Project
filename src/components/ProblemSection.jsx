import { useEffect, useRef, useState } from 'react'

const TIMELINE = [
  { time: '08:00', label: 'Reception opens',            type: 'open',    icon: '○' },
  { time: '10:15', label: 'Patient enquiry — answered', type: 'handled', icon: '●' },
  { time: '11:42', label: 'Booking confirmed',          type: 'handled', icon: '●' },
  { time: '13:40', label: 'Staff at capacity',          type: 'busy',    icon: '◐' },
  { time: '14:55', label: 'Missed WhatsApp message',    type: 'missed',  icon: '○' },
  { time: '17:30', label: 'Reception closes',           type: 'closed',  icon: '●' },
  { time: '19:12', label: 'Enquiry arrives — no reply', type: 'missed',  icon: '○' },
  { time: '21:08', label: 'Patient asks about pricing', type: 'missed',  icon: '○' },
  { time: '23:47', label: 'Another enquiry arrives',    type: 'missed',  icon: '○' },
]

const TYPE_COLORS = {
  open:    { dot: 'var(--color-gold)', line: 'rgba(201,169,97,0.3)', text: 'var(--color-gold-dark)' },
  handled: { dot: 'var(--color-gold)', line: 'rgba(201,169,97,0.35)', text: 'var(--color-text)' },
  busy:    { dot: 'var(--color-muted)', line: 'rgba(83,96,106,0.25)', text: 'var(--color-muted)' },
  closed:  { dot: 'var(--color-text)', line: 'rgba(10,10,11,0.2)',   text: 'var(--color-text)' },
  missed:  { dot: 'var(--color-red)',  line: 'rgba(167,71,61,0.25)', text: 'var(--color-red)' },
}

function useInView(threshold = 0.15) {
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

export default function ProblemSection() {
  const [sectionRef, inView] = useInView(0.1)
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    let frame = 0
    const updateProgress = () => {
      const rect = sectionRef.current?.getBoundingClientRect()
      if (!rect) return
      const travel = Math.max(rect.height - window.innerHeight, 1)
      const progress = Math.min(1, Math.max(0, -rect.top / travel))
      setVisible(Math.min(TIMELINE.length, Math.max(1, Math.ceil(progress * TIMELINE.length))))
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

  const afterClosed = visible > 5

  return (
    <>
      <style>{`
        @keyframes lineGrow {
          from { transform: scaleY(0); }
          to   { transform: scaleY(1); }
        }
        @keyframes dotPulse {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.35); }
          100% { transform: scale(1); }
        }
        @keyframes textReveal {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <section
        ref={sectionRef}
        style={{
          background: 'var(--color-white)',
          padding: '148px 0 112px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* No hard top rule — section receives smooth colour bridge from ticker */}

        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '80px', alignItems: 'center',
          }} className="problem-grid">

            {/* ── Left: Timeline ── */}
            <div>
              <p className="text-label" style={{ marginBottom: '16px' }}>The problem</p>
              <h2 style={{
                fontFamily: 'var(--font-sans)', fontWeight: 800,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                lineHeight: 1.08, letterSpacing: '-0.035em',
                color: 'var(--color-black)', margin: '0 0 40px',
              }}>
                A day in the clinic
              </h2>

              {/* Timeline */}
              <div style={{ position: 'relative', paddingLeft: '20px' }}>
                {/* Vertical rail */}
                <div style={{
                  position: 'absolute', left: '7px', top: '8px', bottom: '8px', width: '1px',
                  background: 'var(--color-border)',
                }} />
                <div aria-hidden="true" style={{
                  position: 'absolute', left: '7px', top: '8px', width: '1px',
                  height: 'calc(100% - 16px)', background: 'var(--color-gold)',
                  transform: `scaleY(${Math.max(0, (visible - 1) / (TIMELINE.length - 1))})`,
                  transformOrigin: 'top', transition: 'transform 0.55s cubic-bezier(.22,1,.36,1)',
                }} />

                {TIMELINE.map((item, i) => {
                  const colors = TYPE_COLORS[item.type]
                  const show   = i < visible
                  return (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'flex-start', gap: '18px',
                      marginBottom: i < TIMELINE.length - 1 ? '18px' : 0,
                      opacity: show ? 1 : 0,
                      transform: show ? 'none' : 'translateX(-6px)',
                      transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(.22,1,.36,1)',
                    }}>
                      {/* Dot */}
                      <div style={{
                        position: 'relative', zIndex: 1,
                        width: '14px', height: '14px', borderRadius: '50%',
                        background: colors.dot,
                        border: '2px solid var(--color-white)',
                        marginTop: '1px', flexShrink: 0,
                        marginLeft: '-14px',
                        boxShadow: item.type === 'missed' ? '0 0 0 3px rgba(167,71,61,0.12)' : 'none',
                        animation: show && item.type === 'missed' ? 'dotPulse 0.5s ease' : 'none',
                      }} />

                      <div style={{ flex: 1, paddingBottom: '2px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1px' }}>
                          <span style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                            fontWeight: 600, color: 'var(--color-muted)',
                            letterSpacing: '0.02em', flexShrink: 0,
                          }}>
                            {item.time}
                          </span>
                          <div style={{ flex: 1, height: '1px', background: colors.line }} />
                        </div>
                        <p style={{
                          margin: 0, fontSize: '0.875rem', fontWeight: item.type === 'missed' ? 600 : 400,
                          color: colors.text, lineHeight: 1.4,
                        }}>
                          {item.label}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* ── Right: editorial statement ── */}
            <div>
              <div style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: 'opacity 0.7s 0.3s ease, transform 0.7s 0.3s ease',
              }}>
                {/* Large editorial quote */}
                <div style={{
                  borderLeft: '3px solid var(--color-gold)',
                  paddingLeft: '28px', marginBottom: '48px',
                }}>
                  <p style={{
                    fontFamily: 'var(--font-sans)', fontWeight: 800,
                    fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)',
                    lineHeight: 1.15, letterSpacing: '-0.03em',
                    color: 'var(--color-black)', margin: '0 0 16px',
                  }}>
                    Your clinic closed at 17:30.
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-sans)', fontWeight: 800,
                    fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)',
                    lineHeight: 1.15, letterSpacing: '-0.03em',
                    color: 'var(--color-red)', margin: 0,
                  }}>
                    Your conversations didn't.
                  </p>
                </div>

                <p style={{
                  fontSize: '1rem', lineHeight: 1.78, color: 'var(--color-muted)',
                  maxWidth: '420px', margin: '0 0 40px',
                }}>
                  Every message that arrives outside reception hours is a patient who needed help. Most of them don't wait until morning — they find another clinic.
                </p>

                {/* Missed enquiries counter */}
                <div style={{
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '14px',
                  padding: '24px 28px',
                  display: 'flex', alignItems: 'center', gap: '24px',
                  maxWidth: '380px',
                }}>
                  <div>
                    <p style={{
                      margin: 0, fontWeight: 800,
                      fontSize: '2.8rem', letterSpacing: '-0.06em', lineHeight: 1,
                      color: 'var(--color-red)',
                    }}>
                      {afterClosed ? TIMELINE.filter(t => t.type === 'missed').length : 0}
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 500 }}>
                      missed enquiries — just tonight
                    </p>
                  </div>
                  <div style={{
                    flex: 1, height: '1px',
                    background: 'linear-gradient(90deg, var(--color-border), transparent)',
                  }} />
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ margin: 0, fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.04em', color: 'var(--color-gold-dark)', lineHeight: 1 }}>
                      ×30
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.72rem', color: 'var(--color-muted)' }}>per month</p>
                  </div>
                </div>

                <p style={{
                  marginTop: '28px', fontSize: '0.875rem',
                  color: 'var(--color-muted)', lineHeight: 1.7,
                  borderTop: '1px solid var(--color-border)', paddingTop: '20px',
                  maxWidth: '380px',
                }}>
                  Front Desk answers every message — at 11 PM, on weekends, during surgery — using your real clinic information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .problem-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </>
  )
}
