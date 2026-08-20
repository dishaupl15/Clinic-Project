import { useEffect, useRef, useState, useCallback } from 'react'

/* ────────────────────────────────────────────────────────────────────
   Hero Section
   Left:  original headline + sub + CTAs + trust row
   Right: same dark dashboard shell, right pane replaced with
          6 acquisition channels (styled dark, matching the shell)
──────────────────────────────────────────────────────────────────── */

/* ── 6 acquisition channels data ── */
const ACQ = [
  {
    id: 'walk-ins', num: '01', title: 'Walk-ins',
    desc: 'Convert offline visitors into leads and follow-ups.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="6.5" cy="4" r="2.2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M1.5 14c0-3 2.3-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M12 7l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 10H10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'whatsapp-outbound', num: '02', title: 'WhatsApp Outbound',
    desc: 'Reach potential clinic customers via WhatsApp.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 1.5C4.41 1.5 1.5 4.24 1.5 7.5c0 1.12.32 2.17.87 3.06L1.5 14.5l4.1-.88A6.47 6.47 0 008 14c3.59 0 6.5-2.74 6.5-6.5S11.59 1.5 8 1.5z" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5.5 8.5s.5 1.5 2.5 1.5 2.5-1.5 2.5-1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'meta-ads', num: '03', title: 'Meta Ads',
    desc: 'Turn Facebook & Instagram clicks into WhatsApp conversations.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1.5" y="4" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5 8l2.5 2.5 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12.5" cy="3.5" r="2" fill="currentColor" opacity="0.9"/>
      </svg>
    ),
  },
  {
    id: 'partnerships', num: '04', title: 'Partnerships',
    desc: 'Grow through trusted distributors and referral partners.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 10s0-1.5 2-1.5 2 1.5 2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M9 10s0-1.5 2-1.5 2 1.5 2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="5" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.3"/>
        <circle cx="11" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M7 7h2" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.5 1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'owner-communities', num: '05', title: 'Owner Communities',
    desc: 'Reach clinic and business owners through communities.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
    id: 'free-trial', num: '06', title: 'Free for 30 Days',
    desc: 'Give new customers a risk-free 30-day experience.',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1.5" y="3.5" width="13" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M1.5 7h13" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M5.5 1.5v4M10.5 1.5v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M6 10.5l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

/* ── Acquisition channel card (dark, inside the panel) ── */
function AcqCard({ item, active }) {
  const [hovered, setHovered] = useState(false)
  const lit = active || hovered

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '13px 14px',
        background: active
          ? 'rgba(201,169,97,0.13)'
          : hovered
            ? 'rgba(255,255,255,0.08)'
            : 'rgba(255,255,255,0.04)',
        border: `1px solid ${
          active
            ? 'rgba(201,169,97,0.45)'
            : hovered
              ? 'rgba(201,169,97,0.25)'
              : 'rgba(255,255,255,0.1)'
        }`,
        borderRadius: '12px',
        boxShadow: active
          ? '0 0 18px rgba(201,169,97,0.18), 0 4px 16px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(201,169,97,0.12)'
          : hovered
            ? '0 0 12px rgba(201,169,97,0.10), 0 4px 14px rgba(0,0,0,0.2)'
            : '0 1px 4px rgba(0,0,0,0.15)',
        transform: hovered && !active ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'background 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease, transform 0.22s cubic-bezier(.22,1,.36,1)',
        cursor: 'default',
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Icon badge */}
      <div style={{
        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
        background: active
          ? 'rgba(201,169,97,0.22)'
          : hovered
            ? 'rgba(201,169,97,0.12)'
            : 'rgba(255,255,255,0.07)',
        border: `1px solid ${active ? 'rgba(201,169,97,0.5)' : hovered ? 'rgba(201,169,97,0.2)' : 'rgba(255,255,255,0.1)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: lit ? '#C9A961' : 'rgba(251,250,246,0.55)',
        transition: 'all 0.28s ease',
        transform: hovered ? 'scale(1.1)' : 'scale(1)',
      }}>
        {/* Re-render icon at 18×18 */}
        <span style={{ display: 'flex', transform: 'scale(1.12)' }}>{item.icon}</span>
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Number + active dot row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
          <span style={{
            fontSize: '0.62rem', fontWeight: 800,
            fontFamily: 'var(--font-mono)',
            color: active ? '#C9A961' : 'rgba(251,250,246,0.3)',
            letterSpacing: '0.08em',
            transition: 'color 0.28s ease',
          }}>
            {item.num}
          </span>
          {active && (
            <span style={{
              width: 4, height: 4, borderRadius: '50%',
              background: '#C9A961', flexShrink: 0,
              animation: 'acq-dot-pulse 1.5s ease-in-out infinite',
            }} />
          )}
        </div>
        {/* Title */}
        <p style={{
          margin: '0 0 3px',
          fontSize: '0.78rem', fontWeight: 700,
          letterSpacing: '-0.015em', lineHeight: 1.25,
          color: lit ? 'rgba(251,250,246,0.97)' : 'rgba(251,250,246,0.82)',
          transition: 'color 0.28s ease',
        }}>
          {item.title}
        </p>
        {/* Description */}
        <p style={{
          margin: 0,
          fontSize: '0.67rem', lineHeight: 1.45,
          color: lit ? 'rgba(251,250,246,0.52)' : 'rgba(251,250,246,0.38)',
          transition: 'color 0.28s ease',
        }}>
          {item.desc}
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const heroRef         = useRef(null)
  const [scrollY, setScrollY]   = useState(0)
  const [mouse, setMouse]       = useState({ x: 0, y: 0 })
  const [activeAcq, setActiveAcq] = useState(0)
  const pointerFrameRef = useRef(0)
  const scrollFrameRef  = useRef(0)

  /* Cycle active acquisition item every 2.4 s */
  useEffect(() => {
    const t = setInterval(() => setActiveAcq(i => (i + 1) % ACQ.length), 2400)
    return () => clearInterval(t)
  }, [])

  /* Scroll parallax */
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

  /* Mouse parallax */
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
        @keyframes typingBounce {
          0%,60%,100% { transform: translateY(0); opacity: 0.4; }
          30%          { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes acq-dot-pulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50%     { opacity: 0.4; transform: scale(1.6); }
        }
        @keyframes acq-card-in {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes acq-glow-in {
          0%   { box-shadow: 0 0 0 0 rgba(201,169,97,0); }
          50%  { box-shadow: 0 0 14px 2px rgba(201,169,97,0.18); }
          100% { box-shadow: 0 4px 16px rgba(201,169,97,0.12), inset 0 0 0 1px rgba(201,169,97,0.1); }
        }

        .hero-h1    { animation: heroEnter 0.8s 0.15s cubic-bezier(.22,1,.36,1) both; }
        .hero-sub   { animation: heroEnter 0.8s 0.30s cubic-bezier(.22,1,.36,1) both; }
        .hero-ctas  { animation: heroEnter 0.8s 0.45s cubic-bezier(.22,1,.36,1) both; }
        .hero-trust { animation: heroEnter 0.8s 0.60s cubic-bezier(.22,1,.36,1) both; }
        .hero-panel { animation: heroEnter 0.9s 0.25s cubic-bezier(.22,1,.36,1) both; }

        .acq-card-item {
          animation: acq-card-in 0.55s cubic-bezier(.22,1,.36,1) both;
          display: flex;
        }
        .acq-card-item:nth-child(1) { animation-delay: 0.30s; }
        .acq-card-item:nth-child(2) { animation-delay: 0.36s; }
        .acq-card-item:nth-child(3) { animation-delay: 0.42s; }
        .acq-card-item:nth-child(4) { animation-delay: 0.48s; }
        .acq-card-item:nth-child(5) { animation-delay: 0.54s; }
        .acq-card-item:nth-child(6) { animation-delay: 0.60s; }
        .acq-card-item > div { width: 100%; }

        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-panel-wrap { order: -1; }
        }
        @media (max-width: 640px) {
          .hero-cta-row { flex-direction: column !important; }
          .hero-cta-row .btn { width: 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-h1, .hero-sub, .hero-ctas, .hero-trust, .hero-panel, .acq-card-item {
            animation: none !important; opacity: 1 !important; transform: none !important;
          }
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
        {/* ── Background grid ── */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', inset: '-60px',
            backgroundImage: `
              linear-gradient(rgba(10,10,11,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(10,10,11,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '52px 52px',
            animation: 'gridMove 80s linear infinite',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 70% at 60% 40%, transparent 40%, var(--color-bg) 85%)',
          }} />
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07 }} aria-hidden="true">
            <line x1="60%" y1="0" x2="40%" y2="100%" stroke="#C9A961" strokeWidth="0.5" strokeDasharray="6 10"/>
            <line x1="75%" y1="0" x2="55%" y2="100%" stroke="#C9A961" strokeWidth="0.5" strokeDasharray="4 14"/>
            <circle cx="62%" cy="28%" r="120" fill="none" stroke="#C9A961" strokeWidth="0.4" strokeDasharray="3 9"/>
          </svg>
          {[[20, 15], [70, 65], [45, 80], [85, 35]].map(([x, y], i) => (
            <div key={i} style={{
              position: 'absolute', left: `${x}%`, top: `${y}%`,
              width: '8px', height: '8px',
              transform: 'translate(-50%,-50%) rotate(45deg)',
              border: '1px solid rgba(201,169,97,0.15)',
            }} />
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div
            className="hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.3fr',
              gap: '48px',
              alignItems: 'center',
              padding: '80px 0 88px',
              transform: `translateY(${textShiftY}px)`,
              transition: 'transform 0.1s linear',
            }}
          >

            {/* ══ LEFT — original copy ══════════════════════════════ */}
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

              {/* Headline — original */}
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

              {/* Sub — original */}
              <p className="hero-sub" style={{
                fontSize: 'clamp(1rem, 1.6vw, 1.1rem)', lineHeight: 1.75,
                color: 'var(--color-muted)', margin: '24px 0 0', maxWidth: '440px',
              }}>
                Front Desk handles patient enquiries instantly — prices, availability, bookings — and hands over to your team when it matters.
              </p>

              {/* CTAs — original */}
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

              {/* Trust row — original */}
              <div className="hero-trust" style={{
                display: 'flex', alignItems: 'center', gap: '20px',
                marginTop: '40px', flexWrap: 'wrap',
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {['CL', '24', 'HQ'].map((src, i) => (
                    <span key={i} aria-hidden="true" style={{
                      width: 32, height: 32, borderRadius: '50%',
                      border: '2px solid var(--color-bg)',
                      background: i === 1 ? 'var(--color-gold)' : 'var(--color-black)',
                      color: i === 1 ? 'var(--color-black)' : 'var(--color-gold-light)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.52rem', fontWeight: 800, marginLeft: i ? '-9px' : 0,
                    }}>{src}</span>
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

            {/* ══ RIGHT — dark panel shell + 6 acquisition channels ═══ */}
            <div
              className="hero-panel-wrap hero-panel"
              style={{
                position: 'relative',
                transform: `translate(${panelShiftX}px, ${panelShiftY}px)`,
                transition: 'transform 0.15s ease-out',
                willChange: 'transform',
              }}
            >
              {/* Ambient glow */}
              <div aria-hidden="true" style={{
                position: 'absolute', inset: '-24px',
                background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(201,169,97,0.08) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              {/* ── Panel shell (same as original dashboard) ── */}
              <div style={{
                position: 'relative', zIndex: 1,
                background: '#fff',
                borderRadius: '18px',
                border: '1px solid rgba(0,0,0,0.07)',
                boxShadow: '0 2px 4px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.07), 0 32px 64px rgba(0,0,0,.08)',
                overflow: 'hidden',
                maxWidth: '580px',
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

                {/* ── App body — sidebar + acquisition pane ── */}
                <div style={{ display: 'flex', height: '540px' }}>

                  {/* Sidebar — original */}
                  <div style={{
                    width: '120px', flexShrink: 0,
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
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.64rem', color: '#1c1c1e', lineHeight: 1.2 }}>City Clinic</p>
                          <p style={{ margin: 0, fontSize: '0.54rem', color: '#8e8e93' }}>3 branches</p>
                        </div>
                      </div>
                      <div style={{
                        background: 'rgba(0,0,0,0.05)', borderRadius: '7px',
                        padding: '4px 8px', display: 'flex', gap: '5px', alignItems: 'center',
                      }}>
                        <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                          <circle cx="4.5" cy="4.5" r="3.5" stroke="#aaa" strokeWidth="1.2"/>
                          <path d="M7.5 7.5l1.5 1.5" stroke="#aaa" strokeWidth="1.2" strokeLinecap="round"/>
                        </svg>
                        <span style={{ fontSize: '0.6rem', color: '#aaa' }}>Search</span>
                      </div>
                    </div>
                    {/* Nav items */}
                    {[
                      { label: 'Walk-ins',    active: activeAcq === 0 },
                      { label: 'WhatsApp',    active: activeAcq === 1 },
                      { label: 'Meta Ads',    active: activeAcq === 2 },
                      { label: 'Partners',    active: activeAcq === 3 },
                      { label: 'Communities', active: activeAcq === 4 },
                      { label: 'Free Trial',  active: activeAcq === 5 },
                    ].map((item, i) => (
                      <div key={i} style={{
                        padding: '8px 12px',
                        background: item.active ? 'rgba(201,169,97,0.07)' : 'transparent',
                        borderLeft: item.active ? '2.5px solid var(--color-gold)' : '2.5px solid transparent',
                        display: 'flex', alignItems: 'center', gap: '7px',
                        transition: 'all 0.3s ease',
                      }}>
                        <div style={{
                          width: '6px', height: '6px', borderRadius: '50%',
                          background: item.active ? 'var(--color-gold)' : 'rgba(10,10,11,0.15)',
                          flexShrink: 0, transition: 'background 0.3s ease',
                        }} />
                        <span style={{
                          fontSize: '0.62rem',
                          fontWeight: item.active ? 700 : 500,
                          color: item.active ? '#1c1c1e' : '#8e8e93',
                          transition: 'color 0.3s ease',
                        }}>
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* ── Right pane: acquisition channels ── */}
                  <div style={{
                    flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0,
                    background: '#111117',
                  }}>
                    {/* Pane header — compact */}
                    <div style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid rgba(255,255,255,0.07)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      flexShrink: 0,
                    }}>
                      <div>
                        <p style={{
                          margin: 0,
                          fontSize: '0.6rem', fontWeight: 800,
                          letterSpacing: '0.12em', textTransform: 'uppercase',
                          color: 'rgba(201,169,97,0.85)',
                        }}>
                          Customer Acquisition Channels
                        </p>
                        <p style={{ margin: '2px 0 0', fontSize: '0.68rem', color: 'rgba(251,250,246,0.45)' }}>
                          Six ways to grow your clinic
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {ACQ.map((_, i) => (
                          <div key={i} style={{
                            width: i === activeAcq ? 14 : 5,
                            height: 5, borderRadius: 3,
                            background: i === activeAcq ? '#C9A961' : 'rgba(255,255,255,0.15)',
                            transition: 'all 0.35s cubic-bezier(.22,1,.36,1)',
                          }} />
                        ))}
                      </div>
                    </div>

                    {/* 6 cards grid — single column, full width, all 6 always visible */}
                    <div style={{
                      flex: 1,
                      padding: '10px 12px',
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gridTemplateRows: 'repeat(6, 1fr)',
                      gap: '7px',
                      overflowY: 'hidden',
                    }}>
                      {ACQ.map((item, i) => (
                        <div key={item.id} className="acq-card-item" style={{ minHeight: 0 }}>
                          <AcqCard item={item} active={i === activeAcq} />
                        </div>
                      ))}
                    </div>

                    {/* Pane footer */}
                    <div style={{
                      padding: '8px 14px',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}>
                      <p style={{ margin: 0, fontSize: '0.6rem', color: 'rgba(251,250,246,0.3)' }}>
                        All channels included in every plan
                      </p>
                      <a href="#free-trial" style={{
                        fontSize: '0.62rem', fontWeight: 700,
                        color: '#C9A961', textDecoration: 'none',
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        Try free for 30 days
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating pills */}
              <div style={{
                position: 'absolute', top: '-14px', right: '20px',
                background: '#fff', borderRadius: '100px',
                padding: '6px 13px 6px 9px',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 4px 16px rgba(0,0,0,.09)',
                display: 'flex', alignItems: 'center', gap: '7px',
                fontSize: '0.7rem', fontWeight: 600, color: '#1c1c1e',
                zIndex: 2,
              }}>
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: 'var(--color-gold)',
                  animation: 'statusBlink 2.5s infinite',
                }} />
                6 acquisition channels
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
                Always answering · 24/7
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

        {/* Section transition */}
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
          background: 'linear-gradient(to bottom, transparent 0%, var(--color-bg) 55%, #0A0A0B 100%)',
          pointerEvents: 'none', zIndex: 2,
        }} />
      </section>
    </>
  )
}
