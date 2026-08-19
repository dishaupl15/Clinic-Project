import { useEffect, useRef, useState } from 'react'
import Visual01AfterHours   from './reasons/Visual01AfterHours'
import Visual02KnowledgeMap from './reasons/Visual02KnowledgeMap'
import Visual03Repetitive   from './reasons/Visual03Repetitive'
import Visual04Branches     from './reasons/Visual04Branches'
import Visual05Adapts       from './reasons/Visual05Adapts'
import Visual06ROI          from './reasons/Visual06ROI'

/* ─── Chapter definitions ───────────────────────────────────────────── */
const CHAPTERS = [
  {
    num: '01', label: 'After hours',
    headline: "Patients don't only message during reception hours.",
    body: 'A patient asks about treatment pricing at 11 PM. With Front Desk they get an instant, accurate answer — and often book on the spot. Without it, the question sits until morning and the patient moves on.',
    bullets: ['Instant replies at any hour — midnight included', 'Uses your real prices, never generic placeholders', 'Appointments booked while your team sleeps'],
    accent: '#C9A961', bg: '#0A0A0B',
    Visual: Visual01AfterHours,
  },
  {
    num: '02', label: 'Knowledge base',
    headline: "Your inbox is open 24/7 — even when your desk isn't.",
    body: "Pricing, availability, location, services, doctors, hours, promotions, payment, rescheduling — Front Desk handles all of it from your clinic's own content. Every clinical question still goes to your team.",
    bullets: ['Built from your actual price lists and treatment menus', 'Clinical questions always routed to qualified staff', 'Consistent, accurate answers every single time'],
    accent: '#D6BA78', bg: '#0A0A0B',
    Visual: Visual02KnowledgeMap,
  },
  {
    num: '03', label: 'Repetitive questions',
    headline: "Your staff shouldn't answer the same question 40 times a week.",
    body: 'The questions filling your WhatsApp inbox every day represent real patient intent. Front Desk converts them into appointments instead of letting them drain your reception team.',
    bullets: ['Pricing, parking, directions, hours — resolved instantly', 'Rescheduling and booking handled end-to-end', 'Staff freed to focus on patients physically present'],
    accent: '#E7DFC9', bg: '#14141A',
    Visual: Visual03Repetitive,
  },
  {
    num: '04', label: 'Multi-branch',
    headline: 'Multiple branches should not mean multiple answers.',
    body: 'Each branch keeps its own calendar and local availability. But pricing, service information and approved responses stay consistent across every location. Front Desk routes every patient automatically.',
    bullets: ['Per-branch calendars, hours and local availability', 'Shared pricing and service knowledge across all locations', 'Smart patient routing based on location and need'],
    accent: '#C9A961', bg: '#0A0A0B',
    Visual: Visual04Branches,
  },
  {
    num: '05', label: 'Adapts to you',
    headline: 'It adapts to your clinic — not the other way around.',
    body: 'Dental vocabulary is different from dermatology. Physio booking flows differ from diagnostics. Front Desk is configured for your specialty — not a one-size-fits-all chatbot with generic responses.',
    bullets: ['Specialty-specific vocabulary and treatment knowledge', 'Custom conversation flows per clinic type', 'Works with your existing WhatsApp number from day one'],
    accent: '#D6BA78', bg: '#14141A',
    Visual: Visual05Adapts,
  },
  {
    num: '06', label: 'The economics',
    headline: 'One recovered enquiry can justify the month.',
    body: 'Every unanswered message is a potential appointment that never happened. Use the calculator to see what recovering even a fraction of your missed enquiries could mean for revenue.',
    bullets: ['Calculate potential ROI from recovered enquiries', 'Compare against a transparent, fixed monthly cost', 'No long-term contracts — cancel any time'],
    accent: '#C9A961', bg: '#0A0A0B',
    Visual: Visual06ROI,
  },
]

const N = CHAPTERS.length

/* ─── Hooks ─────────────────────────────────────────────────────────── */
function useReducedMotion() {
  const [v, setV] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const h = () => setV(mq.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])
  return v
}

function useIsMobile(bp = 960) {
  const [v, setV] = useState(() => typeof window !== 'undefined' ? window.innerWidth < bp : false)
  useEffect(() => {
    const h = () => setV(window.innerWidth < bp)
    window.addEventListener('resize', h, { passive: true })
    return () => window.removeEventListener('resize', h)
  }, [bp])
  return v
}

/* ─── Helper: staggered entrance styles ────────────────────────────── */
function makeEnter(active, reduced) {
  return (delay = 0) => {
    if (reduced) return {}
    return {
      opacity:    active ? 1 : 0,
      transform:  active ? 'translateY(0)' : 'translateY(22px)',
      transition: `opacity 0.65s ${delay}s cubic-bezier(.22,1,.36,1), transform 0.65s ${delay}s cubic-bezier(.22,1,.36,1)`,
    }
  }
}

/* ─── Pill ──────────────────────────────────────────────────────────── */
function Pill({ num, label, accent }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 7,
      background: `${accent}14`, border: `1px solid ${accent}2e`,
      borderRadius: 100, padding: '5px 14px 5px 8px',
      width: 'fit-content', marginBottom: 18,
    }}>
      <span style={{
        width: 7, height: 7, borderRadius: '50%', background: accent,
        flexShrink: 0, boxShadow: `0 0 8px ${accent}`,
      }} />
      <span style={{ fontSize: '0.61rem', fontWeight: 700, color: accent, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        {num} — {label}
      </span>
    </div>
  )
}

/* ─── Progress rail (fixed left edge) ──────────────────────────────── */
function ProgressRail({ active }) {
  return (
    <nav style={{
      position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)',
      zIndex: 60, display: 'flex', flexDirection: 'column', alignItems: 'center',
      pointerEvents: 'none',
    }} aria-label="Chapter progress">
      {CHAPTERS.map((ch, i) => {
        const on   = i === active
        const past = i < active
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width:  on ? 10 : 6, height: on ? 10 : 6, borderRadius: '50%',
              background: on ? ch.accent : past ? `${ch.accent}55` : 'rgba(255,255,255,0.14)',
              boxShadow: on ? `0 0 12px ${ch.accent}bb` : 'none',
              transition: 'all 0.4s cubic-bezier(.22,1,.36,1)',
            }} />
            {i < N - 1 && (
              <div style={{
                width: 1, height: 22,
                background: past
                  ? `linear-gradient(180deg,${ch.accent}55,${CHAPTERS[i+1].accent}33)`
                  : 'rgba(255,255,255,0.07)',
                transition: 'background 0.45s ease',
              }} />
            )}
          </div>
        )
      })}
    </nav>
  )
}

/* ─── Sticky left visual panel ──────────────────────────────────────── */
function StickyLeft({ active, reduced }) {
  const ch = CHAPTERS[active]
  return (
    <div style={{
      width: '50%', flexShrink: 0,
      position: 'sticky', top: 68,
      height: 'calc(100vh - 68px)',
      overflow: 'hidden',
    }}>
      {/* Per-chapter bg */}
      {CHAPTERS.map((c, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 80% 70% at 20% 50%, ${c.accent}0d 0%, ${c.bg} 58%)`,
          opacity: i === active ? 1 : 0,
          transition: reduced ? 'none' : 'opacity 0.65s cubic-bezier(.22,1,.36,1)',
        }} />
      ))}

      {/* Grid overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${ch.accent}06 1px,transparent 1px),linear-gradient(90deg,${ch.accent}06 1px,transparent 1px)`,
        backgroundSize: '44px 44px',
        maskImage: 'radial-gradient(ellipse 85% 85% at 25% 50%,black 0%,transparent 70%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 25% 50%,black 0%,transparent 70%)',
      }} />

      {/* Watermark number */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: 20, left: 36, zIndex: 2,
        fontFamily: 'var(--font-sans)', fontWeight: 800,
        fontSize: '9rem', lineHeight: 1, letterSpacing: '-0.07em',
        color: `${ch.accent}0b`, userSelect: 'none', pointerEvents: 'none',
        transition: reduced ? 'none' : 'color 0.55s ease',
      }}>
        {ch.num}
      </div>

      {/* Visual layers */}
      {CHAPTERS.map((c, i) => {
        const isActive = i === active
        const isPast   = i < active
        return (
          <div key={i} style={{
            position: 'absolute', inset: 0, zIndex: 3,
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '40px 48px 40px 56px',
            opacity: isActive ? 1 : 0,
            transform: isActive ? 'translateY(0) scale(1)' : isPast ? 'translateY(-22px) scale(0.97)' : 'translateY(22px) scale(0.97)',
            transition: reduced ? 'none' : 'opacity 0.6s cubic-bezier(.22,1,.36,1), transform 0.6s cubic-bezier(.22,1,.36,1)',
            pointerEvents: isActive ? 'auto' : 'none',
          }}>
            <Pill num={c.num} label={c.label} accent={c.accent} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', overflowY: 'auto', overflowX: 'hidden', paddingBottom: 8 }}>
              <c.Visual active={isActive} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ─── Right text content — vertically sliding chapters ──────────────── */
function TextSlider({ active, prev, direction, reduced }) {
  const ch      = CHAPTERS[active]
  const [shown, setShown] = useState(false)

  // Re-trigger entrance animation on every chapter change
  useEffect(() => {
    setShown(false)
    const t = setTimeout(() => setShown(true), 30)
    return () => clearTimeout(t)
  }, [active])

  const enter = makeEnter(shown, reduced)

  // Slide: coming from below (next) or above (prev)
  const slideIn  = direction === 'next' ? 'translateY(32px)' : 'translateY(-32px)'

  return (
    <div style={{
      flex: 1,
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '80px 64px 80px 56px',
      position: 'relative',
      height: 'calc(100vh - 68px)',
      overflow: 'hidden',
    }}>
      {/* Ambient glow */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(ellipse 60% 50% at 85% 50%,${ch.accent}07 0%,transparent 70%)`,
      }} />

      {/* Content wrapper — slides in vertically */}
      <div
        key={active}
        style={{
          position: 'relative', zIndex: 1,
          opacity:   shown ? 1 : 0,
          transform: shown ? 'translateY(0)' : slideIn,
          transition: reduced ? 'none' : 'opacity 0.55s cubic-bezier(.22,1,.36,1), transform 0.55s cubic-bezier(.22,1,.36,1)',
        }}
      >
        {/* Accent rule */}
        <div style={{
          width: 32, height: 3,
          background: `linear-gradient(90deg,${ch.accent},transparent)`,
          borderRadius: 2, marginBottom: 22,
        }} />

        {/* Headline */}
        <h2 style={{
          fontFamily: 'var(--font-sans)', fontWeight: 800,
          fontSize: 'clamp(1.6rem, 2.5vw, 2.45rem)',
          lineHeight: 1.1, letterSpacing: '-0.033em',
          color: '#fff', margin: '0 0 16px', maxWidth: 460,
          ...enter(0.06),
        }}>
          {ch.headline}
        </h2>

        {/* Body */}
        <p style={{
          fontSize: 'clamp(0.9rem, 1.25vw, 0.98rem)',
          lineHeight: 1.8, color: 'rgba(255,255,255,0.5)',
          margin: '0 0 30px', maxWidth: 420,
          ...enter(0.13),
        }}>
          {ch.body}
        </p>

        {/* Bullets */}
        <ul style={{
          listStyle: 'none', margin: '0 0 40px', padding: 0,
          display: 'flex', flexDirection: 'column', gap: 10,
          ...enter(0.19),
        }}>
          {ch.bullets.map((b, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                background: `${ch.accent}18`, border: `1px solid ${ch.accent}35`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1,
              }}>
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                  <path d="M1.5 4.5l2 2 4-4" stroke={ch.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>{b}</span>
            </li>
          ))}
        </ul>

        {/* Nav row */}
        <NavRow active={active} ch={ch} reduced={reduced} enter={enter} />

        {/* Final CTA */}
        {active === N - 1 && (
          <div style={{ marginTop: 28, ...enter(0.34) }}>
            <a href="#trial" className="btn btn-white" style={{ fontSize: '0.9rem', padding: '13px 28px' }}>
              Start your free trial
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Nav row (prev/next + counter) ────────────────────────────────── */
function NavRow({ active, ch, reduced, enter }) {
  // Access setActive via context passed through props — we use a ref trick
  // Actually nav buttons fire the global handler stored on window during render
  const isFirst = active === 0
  const isLast  = active === N - 1

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...enter(0.26) }}>
      {/* Prev */}
      <button
        onClick={() => window.__rsGo && window.__rsGo('prev')}
        disabled={isFirst}
        aria-label="Previous reason"
        style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: isFirst ? 'not-allowed' : 'pointer',
          opacity: isFirst ? 0.3 : 1,
          transition: 'opacity 0.2s ease, background 0.2s ease',
          flexShrink: 0,
          color: 'inherit',
        }}
        onMouseEnter={e => { if (!isFirst) e.currentTarget.style.background = 'rgba(255,255,255,0.12)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M9 3L5 7l4 4" stroke="rgba(255,255,255,0.7)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Next */}
      {!isLast && (
        <button
          onClick={() => window.__rsGo && window.__rsGo('next')}
          aria-label="Next reason"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 9,
            padding: '11px 22px', borderRadius: 100,
            background: ch.accent, border: 'none',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.82rem', fontWeight: 700,
            color: '#0A0A0B', letterSpacing: '-0.01em',
            transition: 'transform 0.2s cubic-bezier(.22,1,.36,1), opacity 0.2s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
        >
          {CHAPTERS[active + 1]?.label}
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="#0A0A0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}

      {/* Counter */}
      <span style={{
        fontSize: '0.68rem', fontWeight: 600,
        color: 'rgba(255,255,255,0.22)',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.06em',
        marginLeft: isLast ? 0 : 4,
      }}>
        {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
      </span>
    </div>
  )
}

/* ─── Section header ────────────────────────────────────────────────── */
function SectionHeader() {
  const ref     = useRef(null)
  const reduced = useReducedMotion()
  const [inView, setInView] = useState(false)
  const enter   = makeEnter(inView, reduced)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ padding: '96px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Grid */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(201,169,97,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,169,97,0.04) 1px,transparent 1px)',
        backgroundSize: '52px 52px',
        maskImage: 'radial-gradient(ellipse 90% 70% at 50% 100%,black 0%,transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 100%,black 0%,transparent 80%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={enter(0)}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: '0.64rem', fontWeight: 700,
            letterSpacing: '0.13em', textTransform: 'uppercase',
            color: 'var(--color-gold)', marginBottom: 18,
          }}>
            <span style={{ display: 'inline-block', width: 24, height: 1, background: 'linear-gradient(90deg,transparent,var(--color-gold))' }} />
            Why Front Desk
            <span style={{ display: 'inline-block', width: 24, height: 1, background: 'linear-gradient(90deg,var(--color-gold),transparent)' }} />
          </span>
        </div>

        <h2 style={{
          fontFamily: 'var(--font-sans)', fontWeight: 800,
          fontSize: 'clamp(1.85rem, 4.8vw, 3.75rem)',
          lineHeight: 1.06, letterSpacing: '-0.04em',
          color: '#fff', margin: '0 0 18px',
          ...enter(0.1),
        }}>
          6 reasons clinics hand their<br />
          front desk to <span style={{ color: 'var(--color-gold)' }}>Front Desk</span>
        </h2>

        <p style={{
          fontSize: 'clamp(0.93rem, 1.45vw, 1.05rem)',
          lineHeight: 1.75, color: 'rgba(255,255,255,0.4)',
          maxWidth: 520, margin: '0 auto 48px',
          ...enter(0.18),
        }}>
          The same questions arrive every day. Front Desk answers them — so your team can focus on the patients already in front of them.
        </p>

        {/* Chapter pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 7, ...enter(0.26) }}>
          {CHAPTERS.map((ch, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: `${ch.accent}0f`, border: `1px solid ${ch.accent}22`,
              borderRadius: 100, padding: '4px 12px',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: ch.accent, flexShrink: 0 }} />
              <span style={{ fontSize: '0.59rem', fontWeight: 700, color: `${ch.accent}cc`, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{ch.num}</span>
              <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>{ch.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Mobile chapter ────────────────────────────────────────────────── */
function MobileChapter({ chapter: ch, index, isLast }) {
  const ref     = useRef(null)
  const reduced = useReducedMotion()
  const [inView, setInView] = useState(false)
  const enter   = makeEnter(inView, reduced)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.08 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ background: ch.bg, position: 'relative', overflow: 'hidden' }}>
      {index > 0 && (
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, left: 24, right: 24, height: 1,
          background: `linear-gradient(90deg,transparent,${ch.accent}20,transparent)`,
        }} />
      )}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(ellipse 90% 60% at 50% 0%,${ch.accent}09 0%,transparent 65%)`,
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', top: 10, right: 14,
        fontFamily: 'var(--font-sans)', fontWeight: 800,
        fontSize: '5rem', lineHeight: 1, letterSpacing: '-0.07em',
        color: `${ch.accent}0c`, userSelect: 'none', pointerEvents: 'none',
      }}>
        {ch.num}
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: '56px 24px 24px' }}>
        <div style={enter(0)}><Pill num={ch.num} label={ch.label} accent={ch.accent} /></div>
        <div style={{ width: 28, height: 3, background: `linear-gradient(90deg,${ch.accent},transparent)`, borderRadius: 2, marginBottom: 16, ...enter(0.04) }} />
        <h2 style={{
          fontFamily: 'var(--font-sans)', fontWeight: 800,
          fontSize: 'clamp(1.3rem, 5.5vw, 1.85rem)',
          lineHeight: 1.12, letterSpacing: '-0.03em',
          color: '#fff', margin: '0 0 12px', ...enter(0.08),
        }}>
          {ch.headline}
        </h2>
        <p style={{ fontSize: '0.93rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.47)', margin: 0, ...enter(0.13) }}>
          {ch.body}
        </p>
      </div>

      <div style={{ padding: '0 24px 28px', position: 'relative', zIndex: 1, ...enter(0.17) }}>
        <ch.Visual active={inView} />
      </div>

      <div style={{ padding: '0 24px 56px', position: 'relative', zIndex: 1 }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9, ...enter(0.21) }}>
          {ch.bullets.map((b, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                background: `${ch.accent}18`, border: `1px solid ${ch.accent}32`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1,
              }}>
                <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                  <path d="M1.5 4.5l2 2 4-4" stroke={ch.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.57)', lineHeight: 1.65 }}>{b}</span>
            </li>
          ))}
        </ul>
        {isLast && (
          <div style={{ marginTop: 32, ...enter(0.27) }}>
            <a href="#trial" className="btn btn-white" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem' }}>
              Start your free trial
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Main export ───────────────────────────────────────────────────── */
export default function ReasonsSection() {
  const isMobile  = useIsMobile(960)
  const reduced   = useReducedMotion()
  const [active, setActive]       = useState(0)
  const [direction, setDirection] = useState('next') // 'next' | 'prev'
  const outerRef  = useRef(null)   // the tall scroll-trap container
  const lastWheel = useRef(0)      // debounce wheel events
  const isLocked  = useRef(false)  // prevent double-fire during transition

  const ch = CHAPTERS[active]

  /* ── go(dir) — advance chapter ───────────────────────────────────── */
  const go = (dir) => {
    if (isLocked.current) return
    isLocked.current = true
    setTimeout(() => { isLocked.current = false }, 700)

    setDirection(dir)
    setActive(a => {
      if (dir === 'next') return Math.min(N - 1, a + 1)
      return Math.max(0, a - 1)
    })
  }

  /* Expose go() globally so NavRow buttons can call it */
  useEffect(() => {
    window.__rsGo = go
    return () => { delete window.__rsGo }
  }) // no deps — re-assign every render so active closure is fresh

  /* ── Scroll trap: intercept wheel while section is in viewport ──── */
  useEffect(() => {
    if (isMobile || reduced) return

    const onWheel = (e) => {
      const outer = outerRef.current
      if (!outer) return

      // Check if the sticky panel is currently visible in the viewport
      const rect = outer.getBoundingClientRect()
      if (rect.top > 10 || rect.bottom < window.innerHeight - 10) return

      // Debounce — ignore rapid successive wheel events
      const now = Date.now()
      if (now - lastWheel.current < 600) return
      lastWheel.current = now

      if (e.deltaY > 0 && active < N - 1) {
        e.preventDefault()
        go('next')
      } else if (e.deltaY < 0 && active > 0) {
        e.preventDefault()
        go('prev')
      }
      // If at first/last chapter let the page scroll naturally
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [isMobile, reduced, active]) // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Touch swipe support for mobile ─────────────────────────────── */
  const touchStart = useRef(0)
  useEffect(() => {
    if (!isMobile) return
    const onStart = (e) => { touchStart.current = e.touches[0].clientY }
    const onEnd   = (e) => {
      const diff = touchStart.current - e.changedTouches[0].clientY
      // only trigger on large intentional swipes in mobile click mode
    }
    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchend', onEnd,   { passive: true })
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchend', onEnd)
    }
  }, [isMobile])

  return (
    <>
      <style>{`
        .rs-outer { background: var(--color-black); position: relative; }
        @keyframes rs-drift {
          0%,100% { transform: translate(0,0) translateX(-50%); }
          50%      { transform: translate(8px,-12px) translateX(-50%); }
        }
        @keyframes fdFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 959px) {
          .rs-desktop-panel { display: none !important; }
        }
        @media (min-width: 960px) {
          .rs-mobile-stack { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
        }
      `}</style>

      <section id="reasons" className="rs-outer" aria-label="6 reasons clinics choose Front Desk">
        <SectionHeader />

        {/* ── DESKTOP: scroll-trap sticky layout ─────────────────── */}
        <div
          ref={outerRef}
          className="rs-desktop-panel"
          style={{ position: 'relative' }}
        >
          {/* Per-chapter background */}
          {CHAPTERS.map((c, i) => (
            <div key={i} aria-hidden="true" style={{
              position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
              background: c.bg,
              opacity: i === active ? 1 : 0,
              transition: reduced ? 'none' : 'opacity 0.6s cubic-bezier(.22,1,.36,1)',
            }} />
          ))}

          {/* Sticky viewport-height panel */}
          <div style={{
            position: 'sticky', top: 68,
            height: 'calc(100vh - 68px)',
            display: 'flex', position: 'relative', zIndex: 1,
          }}>
            <ProgressRail active={active} />
            <StickyLeft active={active} reduced={reduced} />
            <TextSlider active={active} direction={direction} reduced={reduced} />
          </div>
        </div>

        {/* ── MOBILE: stacked chapters ──────────────────────────── */}
        <div className="rs-mobile-stack">
          {CHAPTERS.map((c, i) => (
            <MobileChapter key={c.num} chapter={c} index={i} isLast={i === N - 1} />
          ))}
        </div>
      </section>
    </>
  )
}
