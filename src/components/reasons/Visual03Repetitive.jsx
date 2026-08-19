import { useEffect, useRef, useState } from 'react'

/*
  Visual 03 — Question stream with live counters
  ───────────────────────────────────────────────
  9 questions fly in one by one with staggered timeouts.
  Live counters update as each question resolves.
  The final (clinical) question routes to staff — not AI.
*/

const QUESTIONS = [
  { q: "What's included in a root canal?", cat: 'Services',  resolved: true,  delay: 0    },
  { q: 'Do you have parking?',             cat: 'Location',  resolved: true,  delay: 190  },
  { q: 'What does teeth whitening cost?',  cat: 'Pricing',   resolved: true,  delay: 380  },
  { q: 'Any openings this weekend?',       cat: 'Booking',   resolved: true,  delay: 560  },
  { q: 'Do you accept insurance cards?',   cat: 'Payment',   resolved: true,  delay: 740  },
  { q: 'Can I reschedule my appointment?', cat: 'Booking',   resolved: true,  delay: 920  },
  { q: 'Which doctor treats children?',    cat: 'Staff',     resolved: true,  delay: 1100 },
  { q: 'Are you open on Sundays?',         cat: 'Hours',     resolved: true,  delay: 1280 },
  { q: 'Is this safe after my surgery?',   cat: 'Clinical',  resolved: false, delay: 1500 },
]

const CAT = {
  Services: { color: '#52b788', bg: 'rgba(82,183,136,0.12)',  border: 'rgba(82,183,136,0.28)'  },
  Location: { color: '#74b49b', bg: 'rgba(116,180,155,0.12)', border: 'rgba(116,180,155,0.28)' },
  Pricing:  { color: '#40916c', bg: 'rgba(64,145,108,0.12)',  border: 'rgba(64,145,108,0.28)'  },
  Booking:  { color: '#95d5b2', bg: 'rgba(149,213,178,0.12)', border: 'rgba(149,213,178,0.28)' },
  Payment:  { color: '#c8a96e', bg: 'rgba(200,169,110,0.12)', border: 'rgba(200,169,110,0.28)' },
  Staff:    { color: '#a8d5ba', bg: 'rgba(168,213,186,0.12)', border: 'rgba(168,213,186,0.28)' },
  Hours:    { color: '#52b788', bg: 'rgba(82,183,136,0.12)',  border: 'rgba(82,183,136,0.28)'  },
  Clinical: { color: '#e57373', bg: 'rgba(229,115,115,0.12)', border: 'rgba(229,115,115,0.32)' },
}

export default function Visual03Repetitive({ active }) {
  const [visible, setVisible] = useState([])
  const reduced = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    setVisible([])
    if (!active) return
    if (reduced.current) { setVisible(QUESTIONS.map((_, i) => i)); return }
    const timers = QUESTIONS.map((q, i) =>
      setTimeout(() => setVisible(prev => [...prev, i]), q.delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [active])

  const aiCount    = QUESTIONS.filter((q, i) =>  q.resolved && visible.includes(i)).length
  const humanCount = QUESTIONS.filter((q, i) => !q.resolved && visible.includes(i)).length

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Live counters */}
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { val: aiCount,    label: 'Handled by AI',   color: '#40916c', bg: 'rgba(64,145,108,0.1)',   border: 'rgba(64,145,108,0.22)'  },
          { val: humanCount, label: 'Routed to staff', color: '#e57373', bg: 'rgba(229,115,115,0.08)', border: 'rgba(229,115,115,0.2)'  },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: s.bg, border: `1px solid ${s.border}`,
            borderRadius: 10, padding: '10px 14px', textAlign: 'center',
          }}>
            <div style={{
              fontSize: '1.8rem', fontWeight: 800, color: s.color,
              letterSpacing: '-0.05em', lineHeight: 1,
              fontVariantNumeric: 'tabular-nums', transition: 'all 0.25s ease',
            }}>
              {s.val}
            </div>
            <div style={{ fontSize: '0.61rem', color: 'rgba(255,255,255,0.38)', fontWeight: 500, marginTop: 4 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Question stream */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {QUESTIONS.map((q, i) => {
          const vis  = visible.includes(i)
          const meta = CAT[q.cat]
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              opacity: vis ? 1 : 0,
              transform: vis ? 'translateX(0)' : 'translateX(-12px)',
              transition: 'opacity 0.35s ease, transform 0.35s cubic-bezier(.22,1,.36,1)',
            }}>
              <span style={{
                fontSize: '0.54rem', fontWeight: 700,
                color: meta.color, background: meta.bg, border: `1px solid ${meta.border}`,
                borderRadius: 5, padding: '2px 6px',
                whiteSpace: 'nowrap', letterSpacing: '0.03em',
                flexShrink: 0, minWidth: 52, textAlign: 'center',
              }}>
                {q.cat}
              </span>
              <span style={{
                flex: 1, fontSize: '0.71rem',
                color: q.resolved ? 'rgba(255,255,255,0.6)' : 'rgba(229,115,115,0.85)',
                lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {q.q}
              </span>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                background: q.resolved ? 'rgba(64,145,108,0.18)' : 'rgba(229,115,115,0.18)',
                border: `1px solid ${q.resolved ? 'rgba(64,145,108,0.35)' : 'rgba(229,115,115,0.35)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {q.resolved ? (
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                    <path d="M1.5 4.5l2 2 4-4" stroke="#40916c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                    <path d="M4.5 2v2.8M4.5 6.5v.3" stroke="#e57373" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Clinical handoff note */}
      {visible.includes(8) && (
        <div style={{
          background: 'rgba(229,115,115,0.07)', border: '1px solid rgba(229,115,115,0.2)',
          borderRadius: 8, padding: '10px 14px',
          display: 'flex', alignItems: 'center', gap: 8,
          animation: 'fdFadeUp 0.4s ease both',
        }}>
          <span style={{ fontSize: '0.9rem' }} aria-hidden="true">⚕</span>
          <span style={{ fontSize: '0.66rem', color: 'rgba(229,115,115,0.8)', lineHeight: 1.5, fontWeight: 500 }}>
            Clinical questions are always flagged for your staff — never answered by AI.
          </span>
        </div>
      )}
    </div>
  )
}
