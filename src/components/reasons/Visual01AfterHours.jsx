import { useEffect, useRef, useState } from 'react'

/*
  Visual 01 — 24-hour animated timeline
  ──────────────────────────────────────
  A horizontal 24-hour bar with three color segments:
    • AI coverage  (green)   midnight → 9 AM   and   6 PM → midnight
    • Reception    (gold)    9 AM → 6 PM
  A glowing cursor sweeps left-to-right over 4 seconds.
  Six message events appear one by one as the sweep passes their hour.
  A "now" time display updates as the sweep progresses.
*/

const EVENTS = [
  { h: 2,  label: 'Treatment pricing query',  ai: true,  reply: '< 3s'  },
  { h: 7,  label: 'Book appointment — Mon',   ai: true,  reply: '< 3s'  },
  { h: 10, label: 'Confirm Saturday slot',    ai: false, reply: 'Staff' },
  { h: 14, label: 'Opening hours',            ai: false, reply: 'Staff' },
  { h: 19, label: 'Service cost query',       ai: true,  reply: '< 3s'  },
  { h: 23, label: 'Emergency pain query',     ai: true,  reply: '< 3s'  },
]

const R_START = 9 / 24   // fraction where reception begins
const R_END   = 18 / 24  // fraction where reception ends

const HOUR_TICKS = [
  { label: '12 AM', f: 0 },
  { label: '6 AM',  f: 6 / 24 },
  { label: '9 AM',  f: 9 / 24 },
  { label: '12 PM', f: 12 / 24 },
  { label: '6 PM',  f: 18 / 24 },
  { label: '12 AM', f: 1 },
]

function fmtHour(p) {
  const h   = p * 24
  const hh  = Math.floor(h) % 24
  const mm  = String(Math.round((h - Math.floor(h)) * 60)).padStart(2, '0')
  if (hh === 0)  return `12:${mm} AM`
  if (hh < 12)   return `${hh}:${mm} AM`
  if (hh === 12) return `12:${mm} PM`
  return `${hh - 12}:${mm} PM`
}

export default function Visual01AfterHours({ active }) {
  const [prog, setProg]       = useState(0)
  const [shown, setShown]     = useState([])
  const rafRef   = useRef(null)
  const startRef = useRef(null)
  const reduced  = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    setProg(0); setShown([]); startRef.current = null
    if (!active) return
    if (reduced.current) { setProg(1); setShown(EVENTS.map(e => e.h)); return }

    const DURATION = 4000
    const tick = ts => {
      if (!startRef.current) startRef.current = ts
      const p = Math.min((ts - startRef.current) / DURATION, 1)
      setProg(p)
      setShown(EVENTS.filter(e => e.h / 24 <= p).map(e => e.h))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active])

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Timeline bar ── */}
      <div>
        {/* Tick labels */}
        <div style={{ position: 'relative', height: 18, marginBottom: 5 }}>
          {HOUR_TICKS.map((t, i) => (
            <span key={i} style={{
              position: 'absolute',
              left: `${t.f * 100}%`,
              transform: t.f === 0 ? 'none' : t.f === 1 ? 'translateX(-100%)' : 'translateX(-50%)',
              fontSize: '0.56rem', fontWeight: 600,
              color: 'rgba(255,255,255,0.28)', letterSpacing: '0.02em', whiteSpace: 'nowrap',
            }}>
              {t.label}
            </span>
          ))}
        </div>

        {/* Track */}
        <div style={{ position: 'relative', height: 14, borderRadius: 7, overflow: 'hidden', background: 'rgba(255,255,255,0.05)' }}>
          {/* Segments — always present at low opacity */}
          <div style={{ position: 'absolute', left: 0, top: 0, width: `${R_START * 100}%`, height: '100%', background: 'linear-gradient(90deg,#2d6a4f,#40916c)', opacity: 0.45 }} />
          <div style={{ position: 'absolute', left: `${R_START * 100}%`, top: 0, width: `${(R_END - R_START) * 100}%`, height: '100%', background: 'linear-gradient(90deg,#c8a96e,#e8c99a)', opacity: 0.45 }} />
          <div style={{ position: 'absolute', left: `${R_END * 100}%`, top: 0, width: `${(1 - R_END) * 100}%`, height: '100%', background: 'linear-gradient(90deg,#40916c,#52b788)', opacity: 0.45 }} />

          {/* Dark mask right of cursor (unswept area dims remaining bar) */}
          <div style={{
            position: 'absolute', top: 0, bottom: 0,
            left: `${prog * 100}%`, right: 0,
            background: 'rgba(8,16,10,0.58)',
          }} />

          {/* Glowing cursor */}
          <div style={{
            position: 'absolute', top: '50%',
            left: `${prog * 100}%`,
            transform: 'translate(-50%,-50%)',
            width: 16, height: 16, borderRadius: '50%', background: '#fff',
            boxShadow: '0 0 0 3px rgba(64,145,108,0.4), 0 0 14px rgba(64,145,108,0.8)',
            zIndex: 2,
          }} />

          {/* Event dots on the bar */}
          {EVENTS.map(ev => {
            const vis = shown.includes(ev.h)
            return (
              <div key={ev.h} style={{
                position: 'absolute', top: '50%',
                left: `${(ev.h / 24) * 100}%`,
                transform: 'translate(-50%,-50%)',
                width: 6, height: 6, borderRadius: '50%',
                background: ev.ai ? '#74b49b' : '#e8c99a',
                boxShadow: `0 0 6px ${ev.ai ? '#40916c' : '#c8a96e'}`,
                zIndex: 3,
                opacity: vis ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }} />
            )
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
          {[
            { color: '#40916c', label: 'AI handles' },
            { color: '#c8a96e', label: 'Reception (9 AM – 6 PM)' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 24, height: 3, borderRadius: 2, background: l.color, opacity: 0.75 }} />
              <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.37)', fontWeight: 500 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Live time ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%', background: '#40916c', flexShrink: 0,
          animation: 'rs-glow 2s ease-in-out infinite',
        }} />
        <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
          now: {fmtHour(prog)}
        </span>
      </div>

      {/* ── Message feed ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {EVENTS.map(ev => {
          const vis = shown.includes(ev.h)
          const hh  = ev.h
          const tl  = hh === 0 ? '12A' : hh < 12 ? `${hh}A` : hh === 12 ? '12P' : `${hh - 12}P`
          return (
            <div key={ev.h} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              opacity: vis ? 1 : 0,
              transform: vis ? 'translateX(0)' : 'translateX(-10px)',
              transition: 'opacity 0.38s ease, transform 0.38s cubic-bezier(.22,1,.36,1)',
            }}>
              <span style={{
                fontSize: '0.56rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums',
                color: 'rgba(255,255,255,0.27)', width: 28, textAlign: 'right', flexShrink: 0,
              }}>
                {tl}
              </span>
              <div style={{
                flex: 1,
                background: ev.ai ? 'rgba(64,145,108,0.12)' : 'rgba(200,169,110,0.09)',
                border: `1px solid ${ev.ai ? 'rgba(64,145,108,0.25)' : 'rgba(200,169,110,0.18)'}`,
                borderRadius: 8, padding: '5px 10px',
                fontSize: '0.68rem',
                color: ev.ai ? '#74b49b' : 'rgba(255,255,255,0.55)',
                fontWeight: ev.ai ? 500 : 400,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {ev.label}
              </div>
              <span style={{
                fontSize: '0.56rem', fontWeight: 700, flexShrink: 0,
                color: ev.ai ? '#40916c' : '#c8a96e',
                background: ev.ai ? 'rgba(64,145,108,0.12)' : 'rgba(200,169,110,0.1)',
                border: `1px solid ${ev.ai ? 'rgba(64,145,108,0.22)' : 'rgba(200,169,110,0.2)'}`,
                borderRadius: 5, padding: '2px 6px',
              }}>
                {ev.reply}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
