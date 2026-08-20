import { useCallback, useEffect, useRef, useState } from 'react'

/* ─────────────────────────────────────────────
   Shared hook
───────────────────────────────────────────── */
function useInView(threshold = 0.15) {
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

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const TABS = [
  { id: 'routine',  label: 'Routine question' },
  { id: 'booking',  label: 'Booking request' },
  { id: 'clinical', label: 'Clinical question' },
]

const FLOWS = {
  routine: {
    conversation: [
      { from: 'patient',    text: 'What is the consultation fee?' },
      { from: 'fd',         text: null, typing: true },
      { from: 'fd',         text: 'The consultation is ₹1,500.', source: 'Clinic pricing', status: 'Clinic information' },
      { from: 'patient',    text: 'Do you have slots tomorrow?' },
      { from: 'fd',         text: null, typing: true },
      { from: 'fd',         text: 'Yes — 11:30 AM and 3:00 PM are available.', source: 'Availability', status: 'Availability' },
    ],
    activeNodes: ['pricing', 'avail', 'faqs', 'knowledge'],
    outcome: { label: 'Answered instantly', type: 'gold' },
    steps: ['Patient asks', 'FD understands', 'Knowledge retrieved', 'Instant reply'],
  },
  booking: {
    conversation: [
      { from: 'patient',    text: 'Can I book a slot for Saturday morning?' },
      { from: 'fd',         text: null, typing: true },
      { from: 'fd',         text: 'Yes — 9:30 AM and 11:00 AM are open this Saturday.', source: 'Availability', status: 'Availability' },
      { from: 'patient',    text: 'Book 9:30 AM please.' },
      { from: 'fd',         text: null, typing: true },
      { from: 'fd',         text: 'Done — your appointment is confirmed for Saturday 9:30 AM.', source: 'Appointments', status: 'Booking confirmed' },
    ],
    activeNodes: ['avail', 'appts', 'branches'],
    outcome: { label: 'Booking confirmed', type: 'gold' },
    steps: ['Booking intent', 'Check availability', 'Slot selected', 'Appointment confirmed'],
  },
  clinical: {
    conversation: [
      { from: 'patient',    text: "I've had severe chest pain for three days." },
      { from: 'fd',         text: null, typing: true },
      { from: 'fd',         text: 'Connecting you with our clinical team right away.', source: null, status: 'Human handoff' },
      { from: 'system',     text: 'Clinic team has taken over.' },
    ],
    activeNodes: ['staff'],
    outcome: { label: 'Routed to your team', type: 'red' },
    steps: ['Clinical question', 'Boundary detected', 'Staff alerted', 'Team responds'],
  },
}

/* ─────────────────────────────────────────────
   SVG orbital diagram
───────────────────────────────────────────── */
const ORBIT_NODES = [
  { id: 'knowledge', label: 'Clinic\nKnowledge', angle: 270 },
  { id: 'pricing',   label: 'Pricing',           angle: 318 },
  { id: 'avail',     label: 'Availability',      angle:   6 },
  { id: 'appts',     label: 'Appointments',      angle:  54 },
  { id: 'faqs',      label: 'FAQs',              angle: 102 },
  { id: 'branches',  label: 'Branches',          angle: 150 },
  { id: 'staff',     label: 'Staff',             angle: 198 },
  { id: 'hours',     label: 'Hours',             angle: 246 },
]

const CX = 180, CY = 180, R = 130, VBOX = 360

function polar(deg, r) {
  const rad = ((deg - 90) * Math.PI) / 180
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }
}

function SystemDiagram({ activeNodes, flowId }) {
  const active = new Set(activeNodes)
  const isHuman = flowId === 'clinical'

  return (
    <svg
      width="100%" viewBox={`0 0 ${VBOX} ${VBOX}`}
      style={{ overflow: 'visible', maxWidth: 340 }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="wf-hub" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#1e1e26" />
          <stop offset="100%" stopColor="#0A0A0B" />
        </radialGradient>
        <filter id="wf-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Orbit ring */}
      <circle
        cx={CX} cy={CY} r={R}
        fill="none"
        stroke="rgba(216,213,204,0.15)"
        strokeWidth={0.8}
        strokeDasharray="3 8"
      />

      {/* Connection lines */}
      {ORBIT_NODES.map(n => {
        const pos      = polar(n.angle, R)
        const isActive = active.has(n.id)
        const isStaff  = n.id === 'staff' && isHuman
        const lineColor = isStaff
          ? 'rgba(167,71,61,0.6)'
          : isActive
            ? 'rgba(201,169,97,0.55)'
            : 'rgba(216,213,204,0.12)'
        return (
          <line
            key={n.id}
            x1={pos.x} y1={pos.y}
            x2={CX}    y2={CY}
            stroke={lineColor}
            strokeWidth={isActive ? 1.2 : 0.8}
            strokeDasharray={isActive ? '4 3' : '2 8'}
            style={{ transition: 'stroke 0.6s ease, stroke-width 0.6s ease' }}
          />
        )
      })}

      {/* Animated travelling dots on active connections */}
      {ORBIT_NODES.filter(n => active.has(n.id)).map(n => {
        const pos    = polar(n.angle, R)
        const isStaff = n.id === 'staff' && isHuman
        const dotColor = isStaff ? '#A7473D' : '#C9A961'
        return (
          <circle key={`dot-${n.id}`} r={2.5} fill={dotColor} opacity={0}>
            <animate
              attributeName="cx"
              values={`${pos.x};${CX}`}
              dur="1.6s"
              repeatCount="indefinite"
              calcMode="linear"
            />
            <animate
              attributeName="cy"
              values={`${pos.y};${CY}`}
              dur="1.6s"
              repeatCount="indefinite"
              calcMode="linear"
            />
            <animate
              attributeName="opacity"
              values="0;0.9;0.9;0"
              keyTimes="0;0.1;0.8;1"
              dur="1.6s"
              repeatCount="indefinite"
            />
          </circle>
        )
      })}

      {/* Center hub */}
      <circle
        cx={CX} cy={CY} r={46}
        fill="url(#wf-hub)"
        stroke={isHuman ? 'rgba(167,71,61,0.4)' : 'rgba(201,169,97,0.35)'}
        strokeWidth={1.5}
        style={{ transition: 'stroke 0.6s ease' }}
      />
      {/* Subtle inner ring */}
      <circle
        cx={CX} cy={CY} r={38}
        fill="none"
        stroke={isHuman ? 'rgba(167,71,61,0.12)' : 'rgba(201,169,97,0.1)'}
        strokeWidth={1}
      />
      <text x={CX} y={CY - 9} textAnchor="middle"
        fontSize="7.5" fontWeight="800" fill="#C9A961"
        fontFamily="Manrope,sans-serif" letterSpacing="1">
        FRONT
      </text>
      <text x={CX} y={CY + 3} textAnchor="middle"
        fontSize="7.5" fontWeight="800" fill="#C9A961"
        fontFamily="Manrope,sans-serif" letterSpacing="1">
        DESK
      </text>
      <text x={CX} y={CY + 16} textAnchor="middle"
        fontSize="5.5" fontWeight="600" fill="rgba(201,169,97,0.4)"
        fontFamily="Manrope,sans-serif" letterSpacing="0.5">
        AI
      </text>

      {/* Node labels */}
      {ORBIT_NODES.map(n => {
        const pos      = polar(n.angle, R)
        const isActive = active.has(n.id)
        const isStaff  = n.id === 'staff' && isHuman
        const bgColor  = isStaff
          ? 'rgba(167,71,61,0.12)'
          : isActive
            ? 'rgba(201,169,97,0.1)'
            : 'rgba(255,255,255,0.04)'
        const textColor = isStaff
          ? '#A7473D'
          : isActive
            ? '#C9A961'
            : 'rgba(251,250,246,0.38)'
        const borderColor = isStaff
          ? 'rgba(167,71,61,0.3)'
          : isActive
            ? 'rgba(201,169,97,0.3)'
            : 'rgba(255,255,255,0.07)'
        return (
          <g key={`node-${n.id}`}>
            <foreignObject
              x={pos.x - 30} y={pos.y - 16}
              width={60} height={34}
              style={{ overflow: 'visible' }}
            >
              <div style={{
                background: bgColor,
                border: `1px solid ${borderColor}`,
                borderRadius: 6,
                padding: '3px 6px',
                textAlign: 'center',
                transition: 'all 0.5s ease',
                width: 60,
              }}>
                {n.label.split('\n').map((line, li) => (
                  <div key={li} style={{
                    fontSize: '5.5px',
                    fontWeight: 700,
                    fontFamily: 'Manrope,sans-serif',
                    lineHeight: 1.3,
                    color: textColor,
                    transition: 'color 0.5s ease',
                    whiteSpace: 'nowrap',
                  }}>
                    {line}
                  </div>
                ))}
              </div>
            </foreignObject>
          </g>
        )
      })}
    </svg>
  )
}

/* ─────────────────────────────────────────────
   Conversation panel
───────────────────────────────────────────── */
function ConversationPanel({ flowId }) {
  const flow     = FLOWS[flowId]
  const messages = flow.conversation
  const isHuman  = flowId === 'clinical'

  const [visible, setVisible]   = useState(0)
  const [showType, setShowType] = useState(false)
  const timerRefs               = useRef([])

  useEffect(() => {
    timerRefs.current.forEach(clearTimeout)
    timerRefs.current = []
    setVisible(0)
    setShowType(false)

    let delay = 300
    messages.forEach((msg, i) => {
      if (msg.typing) {
        const t1 = setTimeout(() => setShowType(true),  delay)
        const t2 = setTimeout(() => {
          setShowType(false)
          setVisible(i + 1)
        }, delay + 900)
        timerRefs.current.push(t1, t2)
        delay += 1100
      } else {
        const t = setTimeout(() => setVisible(i + 1), delay)
        timerRefs.current.push(t)
        delay += 800
      }
    })
    return () => timerRefs.current.forEach(clearTimeout)
  }, [flowId]) // eslint-disable-line react-hooks/exhaustive-deps

  const shownMessages = messages.filter((m, i) => !m.typing && i < visible)

  return (
    <div style={{
      background: '#0F0F14',
      borderRadius: 16,
      border: '1px solid rgba(255,255,255,0.07)',
      overflow: 'hidden',
      width: '100%',
      maxWidth: 360,
    }}>
      {/* Header bar */}
      <div style={{
        background: '#141419',
        padding: '12px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'rgba(201,169,97,0.15)',
          border: '1px solid rgba(201,169,97,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
            <path d="M6 1C3.24 1 1 3.01 1 5.5c0 .86.24 1.67.67 2.36L1 11l3.25-.65A5.1 5.1 0 006 10.5C8.76 10.5 11 8.49 11 6S8.76 1 6 1z" fill="#C9A961"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#FBFAF6', lineHeight: 1.2 }}>
            Front Desk AI
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%',
              background: isHuman ? '#A7473D' : '#4caf7d',
              animation: 'statusPulse 2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: '0.6rem', color: 'rgba(251,250,246,0.45)' }}>
              {isHuman ? 'Clinic team active' : 'AI responding'}
            </span>
          </div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: '0.58rem', color: 'rgba(251,250,246,0.3)', fontFamily: 'var(--font-mono)' }}>
          {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* Messages */}
      <div style={{ padding: '16px 14px', minHeight: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {shownMessages.map((msg, i) => {
          if (msg.from === 'system') {
            return (
              <div key={i} style={{
                textAlign: 'center',
                animation: 'wf-msgIn 0.35s cubic-bezier(0.22,1,0.36,1) both',
              }}>
                <span style={{
                  display: 'inline-block',
                  background: 'rgba(167,71,61,0.1)',
                  border: '1px solid rgba(167,71,61,0.25)',
                  borderRadius: 100, padding: '3px 12px',
                  fontSize: '0.62rem', fontWeight: 600,
                  color: '#A7473D',
                }}>
                  {msg.text}
                </span>
              </div>
            )
          }
          const isPatient = msg.from === 'patient'
          return (
            <div key={i} style={{
              display: 'flex',
              justifyContent: isPatient ? 'flex-end' : 'flex-start',
              animation: 'wf-msgIn 0.35s cubic-bezier(0.22,1,0.36,1) both',
            }}>
              <div style={{ maxWidth: '78%' }}>
                <div style={{
                  background: isPatient
                    ? 'rgba(201,169,97,0.12)'
                    : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${isPatient ? 'rgba(201,169,97,0.2)' : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: isPatient ? '12px 12px 3px 12px' : '12px 12px 12px 3px',
                  padding: '9px 12px',
                }}>
                  <p style={{
                    margin: 0,
                    fontSize: '0.78rem',
                    color: isPatient ? 'rgba(251,250,246,0.88)' : 'rgba(251,250,246,0.92)',
                    lineHeight: 1.5,
                  }}>
                    {msg.text}
                  </p>
                </div>
                {msg.source && (
                  <div style={{
                    marginTop: 4,
                    display: 'flex', alignItems: 'center', gap: 5,
                  }}>
                    <div style={{
                      width: 4, height: 4, borderRadius: '50%',
                      background: msg.status === 'Human handoff' ? '#A7473D' : '#C9A961',
                      flexShrink: 0,
                    }} />
                    <span style={{
                      fontSize: '0.58rem', fontWeight: 600,
                      color: msg.status === 'Human handoff'
                        ? 'rgba(167,71,61,0.7)'
                        : 'rgba(201,169,97,0.6)',
                      letterSpacing: '0.04em',
                    }}>
                      {msg.status} · {msg.source}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Typing indicator */}
        {showType && (
          <div style={{
            display: 'flex', justifyContent: 'flex-start',
            animation: 'wf-msgIn 0.25s ease both',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px 12px 12px 3px',
              padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              {[0, 1, 2].map(d => (
                <div key={d} style={{
                  width: 4, height: 4, borderRadius: '50%',
                  background: 'rgba(201,169,97,0.6)',
                  animation: `typingBounce 1.2s ${d * 0.18}s ease-in-out infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   Main section
───────────────────────────────────────────── */
export default function WorkflowSection() {
  const [sectionRef, inView] = useInView(0.1)
  const [activeTab, setActiveTab] = useState('routine')

  const handleTab = useCallback((id) => {
    setActiveTab(id)
  }, [])

  const flow = FLOWS[activeTab]

  return (
    <>
      <style>{`
        @keyframes wf-msgIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes wf-fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .wf-tab {
          padding: 8px 20px;
          border-radius: 100px;
          border: 1.5px solid var(--color-border);
          background: var(--color-white);
          color: var(--color-muted);
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(0.4,0,0.2,1);
          white-space: nowrap;
        }
        .wf-tab:hover {
          border-color: var(--color-gold);
          color: var(--color-text);
        }
        .wf-tab.active {
          background: var(--color-black);
          border-color: var(--color-black);
          color: var(--color-gold);
          font-weight: 700;
        }
        .wf-step {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          transition: opacity 0.4s ease;
        }
        /* Cap-card hover */
        .wf-cap-card {
          padding: 14px 16px;
          background: var(--color-white);
          border: 1px solid var(--color-border);
          border-radius: 10px;
          transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.22s ease;
        }
        .wf-cap-card:hover {
          border-color: rgba(201,169,97,0.35);
          box-shadow: 0 4px 14px rgba(10,10,11,0.07);
          transform: translateY(-2px);
        }
        /* Responsive */
        @media (max-width: 1100px) {
          .wf-main-grid { grid-template-columns: 1fr 280px 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 1024px) {
          .wf-main-grid { grid-template-columns: 1fr !important; }
          .wf-diagram-col { display: none !important; }
          .wf-left-zone { background: none !important; border-right: none !important; }
        }
        @media (max-width: 600px) {
          .wf-convo-col { align-items: stretch !important; }
          .wf-convo-col > * { max-width: 100% !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wf-tab, .wf-cap-card { transition: none !important; }
        }
      `}</style>

      <section
        id="how-it-works"
        ref={sectionRef}
        style={{
          background: 'var(--color-bg)',
          padding: '112px 0 120px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Very subtle architectural background */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(216,213,204,0.18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(216,213,204,0.18) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>

          {/* ── Header ── */}
          <div style={{
            maxWidth: 580,
            marginBottom: 64,
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(18px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <p className="text-label" style={{ marginBottom: 12 }}>Every patient interaction</p>
            <h2 style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 800,
              fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.036em',
              color: 'var(--color-black)',
              margin: '0 0 16px',
            }}>
              One intelligent system.<br />Every patient interaction.
            </h2>
            <p style={{
              color: 'var(--color-muted)',
              fontSize: '1rem',
              lineHeight: 1.75,
              maxWidth: 460,
              margin: 0,
            }}>
              Front Desk sits at the center of your clinic's communication — drawing from your real information to respond instantly and accurately.
            </p>
          </div>

          {/* ── Tabs ── */}
          <div style={{
            display: 'flex',
            gap: 8,
            marginBottom: 52,
            flexWrap: 'wrap',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(12px)',
            transition: 'opacity 0.7s 0.1s ease, transform 0.7s 0.1s ease',
          }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`wf-tab${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => handleTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Main 3-col grid ── */}
          <div
            className="wf-main-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 320px 1fr',
              gap: 48,
              alignItems: 'start',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(20px)',
              transition: 'opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease',
            }}
          >

            {/* COL 1 — Flow steps */}
            <div>
              <p style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-muted)',
                marginBottom: 24,
              }}>
                How it flows
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {flow.steps.map((step, i) => (
                  <div key={`${activeTab}-${i}`} className="wf-step" style={{ marginBottom: i < flow.steps.length - 1 ? 0 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                      {/* Circle */}
                      <div style={{
                        width: 32, height: 32,
                        borderRadius: '50%',
                        background: i === 0
                          ? 'var(--color-black)'
                          : i === flow.steps.length - 1 && activeTab === 'clinical'
                            ? 'rgba(167,71,61,0.1)'
                            : 'var(--color-surface)',
                        border: `1.5px solid ${
                          i === 0
                            ? 'var(--color-black)'
                            : i === flow.steps.length - 1 && activeTab === 'clinical'
                              ? 'rgba(167,71,61,0.3)'
                              : 'var(--color-border)'
                        }`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        animation: `wf-fadeUp 0.5s ${i * 0.1}s cubic-bezier(0.22,1,0.36,1) both`,
                      }}>
                        <span style={{
                          fontSize: '0.6rem',
                          fontWeight: 800,
                          fontFamily: 'var(--font-mono)',
                          color: i === 0
                            ? 'var(--color-gold)'
                            : i === flow.steps.length - 1 && activeTab === 'clinical'
                              ? 'var(--color-red)'
                              : 'var(--color-muted)',
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      {/* Connector */}
                      {i < flow.steps.length - 1 && (
                        <div style={{
                          width: 1,
                          height: 32,
                          background: 'var(--color-border)',
                        }} />
                      )}
                    </div>
                    <div style={{ paddingTop: 6, paddingBottom: i < flow.steps.length - 1 ? 32 : 0 }}>
                      <p style={{
                        margin: 0,
                        fontSize: '0.875rem',
                        fontWeight: i === 0 ? 700 : 400,
                        color: i === 0 ? 'var(--color-black)' : 'var(--color-muted)',
                        lineHeight: 1.4,
                        animation: `wf-fadeUp 0.5s ${i * 0.1 + 0.05}s cubic-bezier(0.22,1,0.36,1) both`,
                      }}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Outcome chip */}
              <div style={{
                marginTop: 32,
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '11px 18px',
                background: flow.outcome.type === 'gold'
                  ? 'rgba(201,169,97,0.08)'
                  : 'rgba(167,71,61,0.06)',
                border: `1px solid ${flow.outcome.type === 'gold' ? 'rgba(201,169,97,0.22)' : 'rgba(167,71,61,0.2)'}`,
                borderRadius: 100,
                animation: 'wf-fadeUp 0.5s 0.45s cubic-bezier(0.22,1,0.36,1) both',
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: flow.outcome.type === 'gold' ? 'var(--color-gold)' : 'var(--color-red)',
                }} />
                <span style={{
                  fontSize: '0.8rem', fontWeight: 700,
                  color: flow.outcome.type === 'gold' ? 'var(--color-gold-dark)' : 'var(--color-red)',
                }}>
                  {flow.outcome.label}
                </span>
              </div>

              {/* Capability pills */}
              <div style={{
                marginTop: 40,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
              }}>
                {[
                  { label: 'No developers needed', sub: 'Set up in 24 hours' },
                  { label: 'Your data, your control', sub: 'You define what it knows' },
                  { label: 'Staff always in the loop', sub: 'One-tap takeover' },
                  { label: 'Existing channels', sub: 'WhatsApp + Messenger' },
                ].map((p, i) => (
                  <div key={i} style={{
                    padding: '14px 16px',
                    background: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 10,
                    transition: 'border-color 0.22s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,169,97,0.35)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}
                  >
                    <p style={{ margin: '0 0 3px', fontWeight: 700, fontSize: '0.78rem', color: 'var(--color-text)', lineHeight: 1.3 }}>{p.label}</p>
                    <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--color-muted)', lineHeight: 1.3 }}>{p.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* COL 2 — System diagram */}
            <div
              className="wf-diagram-col"
              style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 8 }}
            >
              <SystemDiagram activeNodes={flow.activeNodes} flowId={activeTab} />
            </div>

            {/* COL 3 — Conversation */}
            <div
              className="wf-convo-col"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
            >
              <p style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-muted)',
                marginBottom: 16,
                alignSelf: 'flex-start',
              }}>
                Live conversation
              </p>
              <ConversationPanel key={activeTab} flowId={activeTab} />

              {/* Source note */}
              <div style={{
                marginTop: 16,
                padding: '10px 16px',
                background: 'var(--color-white)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                width: '100%',
                maxWidth: 360,
              }}>
                <p style={{
                  margin: 0,
                  fontSize: '0.72rem',
                  color: 'var(--color-muted)',
                  lineHeight: 1.5,
                }}>
                  <span style={{ fontWeight: 700, color: 'var(--color-text)' }}>Source:</span>{' '}
                  {activeTab === 'routine' && "Answers drawn from your clinic's own pricing and schedule data."}
                  {activeTab === 'booking' && "Real availability from your clinic's calendar. No guessing."}
                  {activeTab === 'clinical' && "Clinical questions are never answered by AI. Routed to your team immediately."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
