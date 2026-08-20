import { useEffect, useRef, useState } from 'react'

/* ─────────────────────────────────────────────────────────────────────
   ACQUISITION ENGINE — animated right-side hero visual
   Six channels feed into a central FrontDesk AI node with
   particle animation cycling through each active channel.
───────────────────────────────────────────────────────────────────── */

const CHANNELS = [
  {
    id: 0, num: '01', title: 'Walk-ins',
    short: 'Offline visitors',
    color: '#C9A961',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="6.5" cy="4" r="2.2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M1.5 14c0-3 2.3-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 7l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 10H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 1, num: '02', title: 'WhatsApp Outbound',
    short: 'Direct outreach',
    color: '#4caf7d',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 1.5C4.41 1.5 1.5 4.24 1.5 7.5c0 1.12.32 2.17.87 3.06L1.5 14.5l4.1-.88A6.47 6.47 0 008 14c3.59 0 6.5-2.74 6.5-6.5S11.59 1.5 8 1.5z" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5.5 8.5s.5 1.5 2.5 1.5 2.5-1.5 2.5-1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 2, num: '03', title: 'Meta Ads',
    short: 'Social → WhatsApp',
    color: '#5B8DEF',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="1.5" y="4" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5 8l2.5 2.5 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12.5" cy="3.5" r="2" fill="currentColor" opacity="0.9"/>
      </svg>
    ),
  },
  {
    id: 3, num: '04', title: 'Partnerships',
    short: 'Referral growth',
    color: '#D6BA78',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 10s0-1.5 2-1.5 2 1.5 2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M9 10s0-1.5 2-1.5 2 1.5 2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="5" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="11" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M7 7h2" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.5 1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 4, num: '05', title: 'Owner Communities',
    short: 'Community reach',
    color: '#C9A961',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="3.5" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="12.5" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 14c0-2.2 1.1-3.5 2.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M15 14c0-2.2-1.1-3.5-2.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M4 14c0-2.5 1.8-4 4-4s4 1.5 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 5, num: '06', title: 'Free for 30 Days',
    short: 'Risk-free trial',
    color: '#C9A961',
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="1.5" y="3.5" width="13" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M1.5 7h13" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5.5 1.5v4M10.5 1.5v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M6 10.5l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

/* card positions: 3 left, 3 right, each with top/center/bottom placement */
/* We use a CSS grid approach inside a relative container */

function ChannelCard({ ch, isActive, reduced }) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 13px',
        background: isActive
          ? `${ch.color}12`
          : 'rgba(255,255,255,0.03)',
        border: `1px solid ${isActive ? `${ch.color}40` : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 12,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: isActive
          ? `0 4px 20px ${ch.color}18, 0 0 0 1px ${ch.color}20`
          : '0 2px 8px rgba(0,0,0,0.12)',
        transform: isActive && !reduced ? 'scale(1.02)' : 'scale(1)',
        transition: reduced
          ? 'none'
          : 'transform 0.4s cubic-bezier(.22,1,.36,1), background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        willChange: 'transform',
        cursor: 'default',
      }}
    >
      {/* Icon badge */}
      <div style={{
        width: 30, height: 30, borderRadius: 8, flexShrink: 0,
        background: isActive ? `${ch.color}20` : 'rgba(255,255,255,0.06)',
        border: `1px solid ${isActive ? `${ch.color}35` : 'rgba(255,255,255,0.1)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: isActive ? ch.color : 'rgba(251,250,246,0.45)',
        transition: reduced ? 'none' : 'color 0.4s ease, background 0.4s ease',
      }}>
        {ch.icon}
      </div>
      {/* Text */}
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{
            fontSize: '0.58rem', fontWeight: 800,
            fontFamily: 'var(--font-mono)',
            color: isActive ? ch.color : 'rgba(251,250,246,0.3)',
            letterSpacing: '0.06em',
            transition: reduced ? 'none' : 'color 0.4s ease',
          }}>
            {ch.num}
          </span>
          {isActive && !reduced && (
            <span style={{
              width: 5, height: 5, borderRadius: '50%',
              background: ch.color,
              display: 'inline-block',
              animation: 'ae-pulse 1.5s ease-in-out infinite',
            }} />
          )}
        </div>
        <p style={{
          margin: 0, fontFamily: 'var(--font-sans)',
          fontWeight: 700, fontSize: '0.75rem',
          letterSpacing: '-0.01em', lineHeight: 1.2,
          color: isActive ? 'rgba(251,250,246,0.92)' : 'rgba(251,250,246,0.55)',
          transition: reduced ? 'none' : 'color 0.4s ease',
          whiteSpace: 'nowrap',
        }}>
          {ch.title}
        </p>
        <p style={{
          margin: 0, fontSize: '0.62rem', lineHeight: 1.3,
          color: isActive ? 'rgba(251,250,246,0.45)' : 'rgba(251,250,246,0.22)',
          transition: reduced ? 'none' : 'color 0.4s ease',
          whiteSpace: 'nowrap',
        }}>
          {ch.short}
        </p>
      </div>
    </div>
  )
}

/* Animated SVG particle travelling from a channel position to center */
function Particle({ fromX, fromY, cx, cy, color, duration, active, reduced }) {
  if (!active || reduced) return null
  const id = `particle-${fromX}-${fromY}`
  return (
    <circle r="3" fill={color} opacity="0">
      <animate
        attributeName="cx" values={`${fromX};${cx}`}
        dur={`${duration}s`} repeatCount="indefinite" calcMode="linear"
      />
      <animate
        attributeName="cy" values={`${fromY};${cy}`}
        dur={`${duration}s`} repeatCount="indefinite" calcMode="linear"
      />
      <animate
        attributeName="opacity"
        values="0;0.9;0.9;0" keyTimes="0;0.1;0.75;1"
        dur={`${duration}s`} repeatCount="indefinite"
      />
    </circle>
  )
}

export default function AcquisitionEngine({ reduced = false }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [nodePulse, setNodePulse] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (reduced) return
    // Cycle channels every 2.2s; pulse node briefly on each switch
    const cycle = () => {
      setNodePulse(true)
      setTimeout(() => setNodePulse(false), 600)
      setActiveIdx(i => (i + 1) % CHANNELS.length)
    }
    timerRef.current = setInterval(cycle, 2200)
    return () => clearInterval(timerRef.current)
  }, [reduced])

  const activeCh = CHANNELS[activeIdx]

  /* SVG geometry — 500×420 viewBox, center at 250, 210 */
  const VW = 500, VH = 420
  const CX = 250, CY = 210

  /* Fixed card anchor points for SVG lines (match CSS positions below) */
  const anchors = [
    { x: 85,  y: 105 },  // ch0 — top-left
    { x: 85,  y: 210 },  // ch1 — mid-left
    { x: 85,  y: 315 },  // ch2 — bot-left
    { x: 415, y: 105 },  // ch3 — top-right
    { x: 415, y: 210 },  // ch4 — mid-right
    { x: 415, y: 315 },  // ch5 — bot-right
  ]

  return (
    <>
      <style>{`
        @keyframes ae-pulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.4; transform: scale(1.6); }
        }
        @keyframes ae-node-glow {
          0%,100% { opacity: 0.55; }
          50%      { opacity: 1; }
        }
        @keyframes ae-orbit {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes ae-lead-in {
          from { opacity: 0; transform: translateY(6px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .ae-card { animation: ae-lead-in 0.5s cubic-bezier(.22,1,.36,1) both; }
        .ae-card:nth-child(1) { animation-delay: 0.1s; }
        .ae-card:nth-child(2) { animation-delay: 0.18s; }
        .ae-card:nth-child(3) { animation-delay: 0.26s; }
        .ae-card:nth-child(4) { animation-delay: 0.34s; }
        .ae-card:nth-child(5) { animation-delay: 0.42s; }
        .ae-card:nth-child(6) { animation-delay: 0.5s; }
        @media (prefers-reduced-motion: reduce) {
          .ae-card { animation: none !important; }
        }
      `}</style>

      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 500,
        marginLeft: 'auto',
        userSelect: 'none',
      }}>

        {/* ── SVG connection layer ── */}
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          width="100%"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="ae-hub-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#222230"/>
              <stop offset="100%" stopColor="#0A0A0B"/>
            </radialGradient>
            <radialGradient id="ae-glow-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={`${activeCh.color}22`}/>
              <stop offset="100%" stopColor="transparent"/>
            </radialGradient>
          </defs>

          {/* Ambient glow around hub */}
          <circle cx={CX} cy={CY} r={70}
            fill="url(#ae-glow-grad)"
            style={{ transition: 'fill 0.5s ease' }}
          />

          {/* Connection lines — all channels */}
          {CHANNELS.map((ch, i) => {
            const a = anchors[i]
            const isAct = i === activeIdx
            return (
              <line key={i}
                x1={a.x} y1={a.y} x2={CX} y2={CY}
                stroke={isAct ? ch.color : 'rgba(255,255,255,0.07)'}
                strokeWidth={isAct ? 1.5 : 1}
                strokeDasharray={isAct ? '5 4' : '3 8'}
                style={{ transition: reduced ? 'none' : 'stroke 0.4s ease, stroke-width 0.4s ease' }}
              />
            )
          })}

          {/* Animated particles on active channel */}
          {!reduced && (
            <Particle
              key={activeIdx}
              fromX={anchors[activeIdx].x}
              fromY={anchors[activeIdx].y}
              cx={CX} cy={CY}
              color={activeCh.color}
              duration={1.6}
              active
              reduced={false}
            />
          )}

          {/* Central hub */}
          {/* Outer slow-spinning dashed ring */}
          <circle cx={CX} cy={CY} r={54}
            fill="none"
            stroke={`${activeCh.color}22`}
            strokeWidth={1}
            strokeDasharray="5 18"
            style={{
              transition: 'stroke 0.5s ease',
              animation: reduced ? 'none' : 'ae-orbit 18s linear infinite',
              transformOrigin: `${CX}px ${CY}px`,
            }}
          />
          {/* Hub circle */}
          <circle cx={CX} cy={CY} r={44}
            fill="url(#ae-hub-grad)"
            stroke={`${activeCh.color}55`}
            strokeWidth={1.5}
            style={{ transition: 'stroke 0.5s ease' }}
          />
          <circle cx={CX} cy={CY} r={36}
            fill="none"
            stroke={`${activeCh.color}18`}
            strokeWidth={1}
            style={{ transition: 'stroke 0.5s ease' }}
          />
          {/* Hub labels */}
          <text x={CX} y={CY - 10} textAnchor="middle"
            fontSize="7" fontWeight="800" fill="#C9A961"
            fontFamily="Manrope,sans-serif" letterSpacing="0.8">
            FRONT
          </text>
          <text x={CX} y={CY + 2} textAnchor="middle"
            fontSize="7" fontWeight="800" fill="#C9A961"
            fontFamily="Manrope,sans-serif" letterSpacing="0.8">
            DESK
          </text>
          <text x={CX} y={CY + 16} textAnchor="middle"
            fontSize="5.5" fontWeight="600" fill="rgba(201,169,97,0.4)"
            fontFamily="Manrope,sans-serif">
            AI
          </text>

          {/* Pulsing center dot */}
          <circle cx={CX} cy={CY + 26} r={3}
            fill={activeCh.color}
            style={{
              transition: 'fill 0.5s ease',
              animation: reduced ? 'none' : 'ae-pulse 2s ease-in-out infinite',
            }}
          />
        </svg>

        {/* ── Channel cards layout — absolute positioned grid ── */}
        <div style={{
          position: 'relative',
          width: '100%',
          paddingTop: `${(VH / VW) * 100}%`,  /* maintain aspect ratio */
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            gridTemplateRows: '1fr 1fr 1fr',
            gap: '10px',
            padding: '10px 0',
            alignItems: 'center',
          }}>

            {/* LEFT column — channels 0, 1, 2 */}
            <div className="ae-card" style={{ gridColumn: 1, gridRow: 1, paddingRight: 8 }}>
              <ChannelCard ch={CHANNELS[0]} isActive={activeIdx === 0} reduced={reduced} />
            </div>
            <div className="ae-card" style={{ gridColumn: 1, gridRow: 2, paddingRight: 8 }}>
              <ChannelCard ch={CHANNELS[1]} isActive={activeIdx === 1} reduced={reduced} />
            </div>
            <div className="ae-card" style={{ gridColumn: 1, gridRow: 3, paddingRight: 8 }}>
              <ChannelCard ch={CHANNELS[2]} isActive={activeIdx === 2} reduced={reduced} />
            </div>

            {/* CENTER — spacer for the SVG hub (column 2) */}
            <div style={{ gridColumn: 2, gridRow: '1 / 4', width: 120 }} />

            {/* RIGHT column — channels 3, 4, 5 */}
            <div className="ae-card" style={{ gridColumn: 3, gridRow: 1, paddingLeft: 8 }}>
              <ChannelCard ch={CHANNELS[3]} isActive={activeIdx === 3} reduced={reduced} />
            </div>
            <div className="ae-card" style={{ gridColumn: 3, gridRow: 2, paddingLeft: 8 }}>
              <ChannelCard ch={CHANNELS[4]} isActive={activeIdx === 4} reduced={reduced} />
            </div>
            <div className="ae-card" style={{ gridColumn: 3, gridRow: 3, paddingLeft: 8 }}>
              <ChannelCard ch={CHANNELS[5]} isActive={activeIdx === 5} reduced={reduced} />
            </div>

          </div>
        </div>

        {/* ── Floating metric pills ── */}
        <div style={{
          position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 8, pointerEvents: 'none', zIndex: 4,
          animation: reduced ? 'none' : 'ae-lead-in 0.6s 0.6s cubic-bezier(.22,1,.36,1) both',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(10,10,11,0.85)',
            border: '1px solid rgba(201,169,97,0.25)',
            borderRadius: 100, padding: '4px 12px 4px 9px',
            backdropFilter: 'blur(8px)',
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#C9A961', display: 'block', animation: reduced ? 'none' : 'ae-pulse 2s ease-in-out infinite' }} />
            <span style={{ fontSize: '0.62rem', fontWeight: 700, color: 'rgba(251,250,246,0.75)', letterSpacing: '0.02em' }}>
              6 acquisition channels
            </span>
          </div>
        </div>

        <div style={{
          position: 'absolute', bottom: -14, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 8, pointerEvents: 'none', zIndex: 4,
          animation: reduced ? 'none' : 'ae-lead-in 0.6s 0.8s cubic-bezier(.22,1,.36,1) both',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(10,10,11,0.85)',
            border: `1px solid ${activeCh.color}35`,
            borderRadius: 100, padding: '4px 12px 4px 9px',
            backdropFilter: 'blur(8px)',
            transition: 'border-color 0.4s ease',
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: activeCh.color, display: 'block', transition: 'background 0.4s ease' }} />
            <span style={{ fontSize: '0.62rem', fontWeight: 600, color: 'rgba(251,250,246,0.6)', letterSpacing: '0.02em', transition: 'none' }}>
              Active: <strong style={{ color: activeCh.color, transition: 'color 0.4s ease' }}>{activeCh.title}</strong>
            </span>
          </div>
        </div>

      </div>
    </>
  )
}
