import { useEffect, useRef, useState, useCallback } from 'react'

/* ─── Demo conversation sequence ─────────────────────────────────────────
   Shows: availability → pricing → clinical question → human handoff
   Each step is carefully timed to feel like a real conversation.
──────────────────────────────────────────────────────────────────────── */
const SEQUENCE = [
  { id: 1, type: 'patient',  text: 'Hi, do you have appointments available tomorrow?',  time: '10:14 AM', tag: null,               delay: 800   },
  { id: 2, type: 'typing',                                                               delay: 1600  },
  { id: 3, type: 'agent',   text: 'Yes. We have availability at 11:30 AM and 3:00 PM. Which works for you?', time: '10:14 AM', tag: 'Availability', delay: 2800 },
  { id: 4, type: 'patient', text: 'How much is the consultation?',                      time: '10:15 AM', tag: null,               delay: 4200  },
  { id: 5, type: 'typing',                                                               delay: 4900  },
  { id: 6, type: 'agent',   text: 'The consultation fee is ₹1,500. No hidden charges.', time: '10:15 AM', tag: 'Clinic information', delay: 6000 },
  { id: 7, type: 'patient', text: 'I have a medical question about my condition...',    time: '10:16 AM', tag: null,               delay: 7600  },
  { id: 8, type: 'typing',                                                               delay: 8300  },
  { id: 9, type: 'handoff', text: 'Connecting you with the clinic team.',               time: '10:16 AM', tag: 'Human handoff',     delay: 9600  },
]

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '6px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '3px',
        background: '#fff', borderRadius: '14px 14px 14px 3px',
        padding: '10px 14px', boxShadow: '0 1px 3px rgba(0,0,0,.06)',
      }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: '5px', height: '5px', borderRadius: '50%', background: '#bbb',
            display: 'block',
            animation: `typingBounce 1.1s ${i * 0.18}s infinite`,
          }} />
        ))}
      </div>
    </div>
  )
}

function ChatMessage({ msg, isNew }) {
  const isPatient  = msg.type === 'patient'
  const isHandoff  = msg.type === 'handoff'

  if (isHandoff) {
    return (
      <div style={{
        display: 'flex', justifyContent: 'center', marginBottom: '8px',
        opacity: isNew ? 0 : 1,
        transform: isNew ? 'translateY(8px)' : 'translateY(0)',
        transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(.22,1,.36,1)',
        animation: isNew ? 'msgIn 0.4s cubic-bezier(.22,1,.36,1) both' : 'none',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(201,169,97,0.1), rgba(159,126,50,0.08))',
          border: '1px solid rgba(201,169,97,0.28)',
          borderRadius: '10px', padding: '10px 16px',
          display: 'flex', alignItems: 'center', gap: '10px',
          maxWidth: '85%',
        }}>
          <div style={{
            width: '24px', height: '24px', borderRadius: '50%',
            background: 'rgba(201,169,97,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="4" r="2" stroke="#9F7E32" strokeWidth="1.2"/>
              <path d="M1.5 11c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5" stroke="#9F7E32" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: '0.72rem', fontWeight: 700, color: '#9F7E32' }}>{msg.text}</p>
            <p style={{ margin: 0, fontSize: '0.62rem', color: 'rgba(159,126,50,0.7)', marginTop: '1px' }}>
              A clinic team member will respond shortly
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: isPatient ? 'flex-end' : 'flex-start',
      marginBottom: '6px',
      animation: isNew ? 'msgIn 0.35s cubic-bezier(.22,1,.36,1) both' : 'none',
    }}>
      {!isPatient && (
        <div style={{
          width: '22px', height: '22px', borderRadius: '50%',
          background: 'var(--color-black)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginRight: '6px', flexShrink: 0, alignSelf: 'flex-end', marginBottom: '1px',
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 2.5h7v1H1.5zM1.5 4.5h5.5v1H1.5zM1.5 6.5h4v1H1.5z" fill="rgba(201,169,97,0.9)"/>
          </svg>
        </div>
      )}
      <div style={{ maxWidth: '78%' }}>
        {!isPatient && msg.tag && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            marginBottom: '3px', marginLeft: '2px',
          }}>
            <span style={{
              width: '5px', height: '5px', borderRadius: '50%',
              background: 'var(--color-gold)', flexShrink: 0,
            }} />
            <span style={{ fontSize: '0.56rem', fontWeight: 700, color: 'var(--color-gold)', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              {msg.tag}
            </span>
          </div>
        )}
        <div style={{
          background: isPatient ? 'var(--color-gold-light)' : '#fff',
          borderRadius: isPatient ? '12px 12px 3px 12px' : '12px 12px 12px 3px',
          padding: '9px 12px',
          fontSize: '0.78rem', lineHeight: 1.5, color: '#1c1c1e',
          boxShadow: '0 1px 3px rgba(0,0,0,.07)',
        }}>
          {msg.text}
        </div>
        <div style={{
          display: 'flex',
          justifyContent: isPatient ? 'flex-end' : 'flex-start',
          marginTop: '2px', paddingRight: isPatient ? '2px' : '0', paddingLeft: isPatient ? '0' : '2px',
        }}>
          <span style={{ fontSize: '0.55rem', color: '#aaa' }}>{msg.time}</span>
          {isPatient && (
            <span style={{ fontSize: '0.55rem', color: '#93c5fd', marginLeft: '3px' }}>✓✓</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const heroRef  = useRef(null)
  const [messages, setMessages]     = useState([])
  const [showTyping, setShowTyping] = useState(false)
  const [newIds, setNewIds]         = useState(new Set())
  const [scrollY, setScrollY]       = useState(0)
  const [mouse, setMouse]           = useState({ x: 0, y: 0 })
  const timersRef = useRef([])
  const chatEndRef = useRef(null)
  const pointerFrameRef = useRef(0)
  const scrollFrameRef = useRef(0)

  /* ── Conversation loop ─────────────────────────────────────────── */
  const runSequence = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setMessages([])
    setShowTyping(false)
    setNewIds(new Set())

    SEQUENCE.forEach((step) => {
      const t = setTimeout(() => {
        if (step.type === 'typing') {
          setShowTyping(true)
        } else {
          setShowTyping(false)
          setMessages(prev => [...prev, step])
          setNewIds(prev => new Set([...prev, step.id]))
          setTimeout(() => setNewIds(prev => { const n = new Set(prev); n.delete(step.id); return n }), 600)
        }
      }, step.delay)
      timersRef.current.push(t)
    })

  }, [])

  useEffect(() => {
    runSequence()
    return () => timersRef.current.forEach(clearTimeout)
  }, [runSequence])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, showTyping])

  /* ── Scroll parallax ───────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      if (scrollFrameRef.current) return
      scrollFrameRef.current = requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        scrollFrameRef.current = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (scrollFrameRef.current) cancelAnimationFrame(scrollFrameRef.current)
    }
  }, [])

  /* ── Mouse parallax ────────────────────────────────────────────── */
  useEffect(() => {
    const onMove = (e) => {
      if (pointerFrameRef.current) return
      pointerFrameRef.current = requestAnimationFrame(() => {
      const rect = heroRef.current?.getBoundingClientRect()
      if (!rect) { pointerFrameRef.current = 0; return }
      setMouse({
        x: ((e.clientX - rect.left) / rect.width  - 0.5) * 2,
        y: ((e.clientY - rect.top)  / rect.height - 0.5) * 2,
      })
      pointerFrameRef.current = 0
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (pointerFrameRef.current) cancelAnimationFrame(pointerFrameRef.current)
    }
  }, [])

  const panelShiftX = mouse.x * 6
  const panelShiftY = mouse.y * 4 + scrollY * 0.06
  const textShiftY  = -scrollY * 0.03

  return (
    <>
      <style>{`
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes statusBlink {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.3; }
        }
        @keyframes gridMove {
          0%   { transform: translate(0,0); }
          100% { transform: translate(52px,52px); }
        }
        @keyframes pulseRing {
          0%   { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .hero-h1 { animation: heroEnter 0.8s 0.15s cubic-bezier(.22,1,.36,1) both; }
        .hero-sub { animation: heroEnter 0.8s 0.3s cubic-bezier(.22,1,.36,1) both; }
        .hero-ctas { animation: heroEnter 0.8s 0.45s cubic-bezier(.22,1,.36,1) both; }
        .hero-trust { animation: heroEnter 0.8s 0.6s cubic-bezier(.22,1,.36,1) both; }
        .hero-panel { animation: heroEnter 0.9s 0.25s cubic-bezier(.22,1,.36,1) both; }
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-panel-wrap { order: -1; }
        }
        @media (max-width: 640px) {
          .hero-cta-row { flex-direction: column !important; }
          .hero-cta-row .btn { width: 100%; justify-content: center; }
        }
      `}</style>

      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--color-bg)',
          overflow: 'hidden',
          paddingTop: '68px',
        }}
      >
        {/* ── Technical background grid ───────────────────────────── */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
        }}>
          {/* Primary grid */}
          <div style={{
            position: 'absolute', inset: '-60px',
            backgroundImage: `
              linear-gradient(rgba(10,10,11,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(10,10,11,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '52px 52px',
            animation: 'gridMove 80s linear infinite',
          }} />
          {/* Radial mask */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 70% at 60% 40%, transparent 40%, var(--color-bg) 85%)',
          }} />
          {/* Subtle gold accent lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07 }} aria-hidden="true">
            <line x1="60%" y1="0" x2="40%" y2="100%" stroke="#C9A961" strokeWidth="0.5" strokeDasharray="6 10"/>
            <line x1="75%" y1="0" x2="55%" y2="100%" stroke="#C9A961" strokeWidth="0.5" strokeDasharray="4 14"/>
            <circle cx="62%" cy="28%" r="120" fill="none" stroke="#C9A961" strokeWidth="0.4" strokeDasharray="3 9"/>
          </svg>
          {/* Coordinate markers */}
          {[[20, 15], [70, 65], [45, 80], [85, 35]].map(([x, y], i) => (
            <div key={i} style={{
              position: 'absolute', left: `${x}%`, top: `${y}%`,
              width: '8px', height: '8px',
              transform: 'translate(-50%,-50%) rotate(45deg)',
              border: '1px solid rgba(201,169,97,0.15)',
            }} />
          ))}
        </div>

        {/* ── Main content ─────────────────────────────────────────── */}
        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div
            className="hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.1fr',
              gap: '64px',
              alignItems: 'center',
              padding: '80px 0 88px',
              transform: `translateY(${textShiftY}px)`,
              transition: 'transform 0.1s linear',
            }}
          >
            {/* ══ LEFT: Copy ══════════════════════════════════════ */}
            <div>
              {/* Status badge */}
              <div className="hero-h1" style={{
                display: 'inline-flex', alignItems: 'center', gap: '9px',
                background: 'rgba(10,10,11,0.06)',
                border: '1px solid rgba(10,10,11,0.1)',
                borderRadius: '100px', padding: '5px 14px 5px 8px',
                marginBottom: '28px',
              }}>
                <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '18px', height: '18px' }}>
                  <span style={{
                    width: '7px', height: '7px', borderRadius: '50%',
                    background: 'var(--color-gold)', display: 'block',
                    animation: 'statusBlink 2.5s ease-in-out infinite',
                  }} />
                  <span style={{
                    position: 'absolute', width: '14px', height: '14px', borderRadius: '50%',
                    border: '1px solid rgba(34,197,94,0.3)',
                    animation: 'pulseRing 2s 0.5s ease-out infinite',
                  }} />
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text)', letterSpacing: '-0.01em' }}>
                  AI-powered clinic communication
                </span>
              </div>

              {/* Headline */}
              <h1 style={{ margin: 0 }} className="hero-h1">
                <span style={{
                  display: 'block', fontFamily: 'var(--font-sans)',
                  fontWeight: 800, fontSize: 'clamp(2.6rem, 5vw, 4.8rem)',
                  lineHeight: 1.04, letterSpacing: '-0.04em', color: 'var(--color-black)',
                }}>
                  Your clinic's
                </span>
                <span style={{
                  display: 'block', fontFamily: 'var(--font-sans)',
                  fontWeight: 800, fontSize: 'clamp(2.6rem, 5vw, 4.8rem)',
                  lineHeight: 1.04, letterSpacing: '-0.04em', color: 'var(--color-black)',
                }}>
                  front desk —
                </span>
                <span style={{
                  display: 'block', fontFamily: 'var(--font-sans)',
                  fontWeight: 800, fontSize: 'clamp(2.6rem, 5vw, 4.8rem)',
                  lineHeight: 1.04, letterSpacing: '-0.04em', color: 'var(--color-gold)',
                }}>
                  always answering.
                </span>
              </h1>

              <p className="hero-sub" style={{
                fontSize: 'clamp(1rem, 1.6vw, 1.1rem)', lineHeight: 1.75,
                color: 'var(--color-muted)', margin: '24px 0 0', maxWidth: '440px',
              }}>
                Front Desk handles patient enquiries instantly — prices, availability, bookings — and hands over to your team when it matters.
              </p>

              {/* CTAs */}
              <div className="hero-ctas hero-cta-row" style={{
                display: 'flex', gap: '12px', flexWrap: 'wrap',
                alignItems: 'center', marginTop: '36px',
              }}>
                <a href="#trial" className="btn btn-primary btn-lg">
                  Start free trial — 30 days
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#how-it-works" className="btn btn-ghost btn-lg">See how it works</a>
              </div>

              {/* Trust row */}
              <div className="hero-trust" style={{
                display: 'flex', alignItems: 'center', gap: '20px',
                marginTop: '40px', flexWrap: 'wrap',
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {[
                    'CL', '24', 'HQ',
                  ].map((src, i) => (
                    <span key={i} aria-hidden="true" style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid var(--color-bg)', background: i === 1 ? 'var(--color-gold)' : 'var(--color-black)', color: i === 1 ? 'var(--color-black)' : 'var(--color-gold-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.52rem', fontWeight: 800, marginLeft: i ? '-9px' : 0 }}>{src}</span>
                  ))}
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '2px', marginBottom: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="var(--color-gold)">
                        <path d="M6 1l1.3 3.5H11l-2.9 2.1 1.1 3.4L6 8.2l-3.2 1.8L4 5.6 1 3.5h3.7z"/>
                      </svg>
                    ))}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--color-muted)', fontWeight: 500 }}>
                    <strong style={{ color: 'var(--color-text)', fontWeight: 700 }}>Clinic-controlled</strong> information
                  </p>
                </div>
                <div style={{ width: '1px', height: '24px', background: 'var(--color-border)' }} />
                <div>
                  <span style={{ fontWeight: 800, fontSize: '0.82rem', color: 'var(--color-gold-dark)', letterSpacing: '0.03em', lineHeight: 1, display: 'block' }}>HUMAN</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-muted)', fontWeight: 500 }}>handoff ready</span>
                </div>
              </div>
            </div>

            {/* ══ RIGHT: Product panel ══════════════════════════════ */}
            <div
              className="hero-panel-wrap hero-panel"
              style={{
                position: 'relative',
                transform: `translate(${panelShiftX}px, ${panelShiftY}px)`,
                transition: 'transform 0.15s ease-out',
                willChange: 'transform',
              }}
            >
              {/* Ambient glow behind panel */}
              <div aria-hidden="true" style={{
                position: 'absolute', inset: '-24px',
                background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(201,169,97,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              {/* ── Chat interface shell ─────────────────────────── */}
              <div style={{
                position: 'relative', zIndex: 1,
                background: '#fff',
                borderRadius: '18px',
                border: '1px solid rgba(0,0,0,0.07)',
                boxShadow: '0 2px 4px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.07), 0 32px 64px rgba(0,0,0,.08)',
                overflow: 'hidden',
                maxWidth: '460px',
                marginLeft: 'auto',
              }}>
                {/* Window chrome */}
                <div style={{
                  height: '40px', background: '#f8f7f5',
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                  display: 'flex', alignItems: 'center', padding: '0 14px', gap: '10px',
                }}>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {['#ff5f57','#febc2e','#28c840'].map(c => (
                      <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <div style={{
                    flex: 1, maxWidth: '280px', margin: '0 auto',
                    background: 'rgba(0,0,0,0.05)', borderRadius: '6px',
                    height: '22px', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', gap: '5px', padding: '0 8px',
                  }}>
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                      <rect x="1" y="1" width="8" height="8" rx="2" stroke="#8e8e93" strokeWidth="1.2"/>
                    </svg>
                    <span style={{ fontSize: '0.65rem', color: '#8e8e93', fontFamily: 'monospace' }}>
                      app.frontdesk.ai
                    </span>
                  </div>
                </div>

                {/* ── App layout ── */}
                <div style={{ display: 'flex', height: '440px' }}>
                  {/* Sidebar */}
                  <div style={{
                    width: '188px', flexShrink: 0,
                    background: '#f9f9f7',
                    borderRight: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex', flexDirection: 'column',
                  }}>
                    {/* Sidebar header */}
                    <div style={{ padding: '12px 12px 9px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px' }}>
                        <div style={{
                          width: '24px', height: '24px', borderRadius: '6px',
                          background: 'var(--color-black)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 2.5h8v1H2zM2 5h6v1H2zM2 7.5h4v1H2z" fill="rgba(201,169,97,0.9)"/>
                          </svg>
                        </div>
                        <div>
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.68rem', color: 'var(--charcoal)', lineHeight: 1.2 }}>City Clinic</p>
                          <p style={{ margin: 0, fontSize: '0.58rem', color: 'var(--gray-mid)' }}>3 branches</p>
                        </div>
                      </div>
                      <div style={{
                        background: 'rgba(0,0,0,0.05)', borderRadius: '7px',
                        padding: '5px 9px', display: 'flex', gap: '5px', alignItems: 'center',
                      }}>
                        <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                          <circle cx="4.5" cy="4.5" r="3.5" stroke="#aaa" strokeWidth="1.2"/>
                          <path d="M7.5 7.5l1.5 1.5" stroke="#aaa" strokeWidth="1.2" strokeLinecap="round"/>
                        </svg>
                        <span style={{ fontSize: '0.64rem', color: '#aaa' }}>Search</span>
                      </div>
                    </div>
                    {/* Conversation list */}
                    {[
                      { name: 'Priya S.',   preview: 'Appointment tom…', time: 'now',  active: true,  unread: 1 },
                      { name: 'Rahul M.',   preview: 'Thank you!',       time: '14m',  active: false, unread: 0 },
                      { name: 'Anjali K.',  preview: 'Confirmed ✓',      time: '1h',   active: false, unread: 0 },
                      { name: 'Deepak V.',  preview: 'What is the fee?', time: '2h',   active: false, unread: 0 },
                    ].map((conv, i) => (
                      <div key={i} style={{
                        padding: '9px 12px',
                        background: conv.active ? 'rgba(201,169,97,0.07)' : 'transparent',
                        borderLeft: conv.active ? '2.5px solid var(--color-gold)' : '2.5px solid transparent',
                        display: 'flex', gap: '8px', alignItems: 'center',
                      }}>
                        <div style={{
                          width: '26px', height: '26px', borderRadius: '50%',
                          background: `hsl(${i * 70 + 30}, 45%, 72%)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.6rem', fontWeight: 700, color: '#fff', flexShrink: 0,
                        }}>
                          {conv.name[0]}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: conv.active ? 700 : 500, color: conv.active ? 'var(--charcoal)' : 'var(--gray-dark)' }}>{conv.name}</span>
                            <span style={{ fontSize: '0.57rem', color: conv.active ? 'var(--color-gold)' : 'var(--gray-mid)' }}>{conv.time}</span>
                          </div>
                          <p style={{ margin: 0, fontSize: '0.6rem', color: 'var(--gray-mid)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{conv.preview}</p>
                        </div>
                        {conv.unread > 0 && (
                          <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: 'var(--color-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.56rem', fontWeight: 700, color: 'var(--color-black)', flexShrink: 0 }}>
                            {conv.unread}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* ── Chat pane ── */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    {/* Chat header */}
                    <div style={{
                      padding: '10px 14px', borderBottom: '1px solid rgba(0,0,0,0.05)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      background: '#fff',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'hsl(30,45%,72%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: '#fff' }}>P</div>
                        <div>
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.76rem', color: 'var(--charcoal)' }}>Priya S.</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-gold)', animation: 'statusBlink 2.5s infinite' }} />
                            <span style={{ fontSize: '0.6rem', color: 'var(--gray-mid)' }}>
                              {messages.some(m => m.type === 'handoff') ? 'Clinic team joined' : 'Front Desk AI'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#e8f5e9', borderRadius: '100px', padding: '3px 8px' }}>
                          <svg width="9" height="9" viewBox="0 0 22 22" fill="none">
                            <path d="M11 2C6.03 2 2 6.03 2 11c0 1.7.46 3.28 1.26 4.64L2 20l4.55-1.22A8.96 8.96 0 0011 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z" fill="var(--color-gold)"/>
                          </svg>
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#166534' }}>WhatsApp</span>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div style={{
                      flex: 1, background: '#f6f5f1',
                      padding: '12px 12px 8px',
                      overflowY: 'auto', display: 'flex', flexDirection: 'column',
                    }}>
                      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.6rem', color: 'var(--gray-mid)', background: 'rgba(255,255,255,0.75)', padding: '2px 9px', borderRadius: '8px' }}>
                          Today · City Clinic
                        </span>
                      </div>
                      {messages.map((msg) => (
                        <ChatMessage key={msg.id} msg={msg} isNew={newIds.has(msg.id)} />
                      ))}
                      {showTyping && <TypingIndicator />}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Input bar */}
                    <div style={{
                      padding: '8px 12px', background: '#fff',
                      borderTop: '1px solid rgba(0,0,0,0.05)',
                      display: 'flex', gap: '7px', alignItems: 'center',
                    }}>
                      <div style={{
                        flex: 1, background: '#f0ede8', borderRadius: '9px',
                        padding: '7px 11px', fontSize: '0.68rem', color: '#aaa',
                        border: '1px solid rgba(0,0,0,0.06)',
                      }}>
                        Front Desk is handling this…
                      </div>
                      <button style={{
                        fontFamily: 'var(--font-sans)',
                        background: 'var(--color-black)', color: 'var(--color-gold)',
                        border: 'none', borderRadius: '7px',
                        padding: '7px 12px', fontSize: '0.64rem', fontWeight: 700,
                        cursor: 'pointer', whiteSpace: 'nowrap',
                      }}>
                        Take over
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Floating status pills ─────────────────────────── */}
              <div style={{
                position: 'absolute', top: '-14px', right: '20px',
                background: '#fff', borderRadius: '100px',
                padding: '6px 13px 6px 9px',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 4px 16px rgba(0,0,0,.09)',
                display: 'flex', alignItems: 'center', gap: '7px',
                fontSize: '0.7rem', fontWeight: 600, color: 'var(--charcoal)',
                zIndex: 2,
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-gold)', animation: 'statusBlink 2.5s infinite' }} />
                Responding in &lt;3s
              </div>

              <div style={{
                position: 'absolute', bottom: '-14px', left: '16px',
                background: 'var(--color-black)',
                borderRadius: '100px', padding: '7px 14px',
                display: 'flex', alignItems: 'center', gap: '7px',
                fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-gold)',
                zIndex: 2, boxShadow: '0 4px 16px rgba(10,10,11,.2)',
              }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <circle cx="5" cy="5" r="4" stroke="rgba(201,169,97,0.6)" strokeWidth="1.1"/>
                  <path d="M5 2.5V5l1.5 1.5" stroke="rgba(201,169,97,0.6)" strokeWidth="1.1" strokeLinecap="round"/>
                </svg>
                24 / 7 · 3 branches
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', bottom: '24px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          opacity: Math.max(0, 1 - scrollY / 80),
          transition: 'opacity 0.2s',
          pointerEvents: 'none',
        }}>
          <div style={{ width: '1px', height: '28px', background: 'linear-gradient(180deg, transparent, var(--color-border))' }} />
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-border)' }} />
        </div>

        {/* Section transition — fades Hero bottom into the dark ticker */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: '120px',
            background: 'linear-gradient(to bottom, transparent 0%, var(--color-bg) 55%, #0A0A0B 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />
      </section>
    </>
  )
}
