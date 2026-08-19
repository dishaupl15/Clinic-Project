import { useEffect, useRef, useState } from 'react'

/*
  Visual 02 — Clinic Knowledge routing graph
  ───────────────────────────────────────────
  Central "Clinic Knowledge" hub, inner category ring, outer question nodes,
  and one special "Clinical → Human" node routed outside.

  Phase sequence (on active):
    0 → base (nothing)
    1 → hub center appears (150ms)
    2 → inner hub tags appear (600ms)
    3 → outer question nodes appear + human node (1100ms)
    4 → SVG connector lines appear + handoff callout (1700ms)
*/

const OUTER = [
  { id: 'price',    label: 'Pricing',       angle:  18, color: '#40916c' },
  { id: 'avail',    label: 'Availability',  angle:  72, color: '#52b788' },
  { id: 'services', label: 'Treatments',    angle: 126, color: '#74b49b' },
  { id: 'location', label: 'Location',      angle: 180, color: '#95d5b2' },
  { id: 'staff',    label: 'Doctors',       angle: 234, color: '#52b788' },
  { id: 'hours',    label: 'Hours',         angle: 288, color: '#a8d5ba' },
  { id: 'promos',   label: 'Promotions',    angle: 342, color: '#c8a96e' },
]

const INNER = [
  { id: 'price2',  label: 'Price',    dx: -30, dy: -32, color: '#40916c' },
  { id: 'cal',     label: 'Calendar', dx:  30, dy: -32, color: '#52b788' },
  { id: 'svc',     label: 'Services', dx: -34, dy:  10, color: '#74b49b' },
  { id: 'loc',     label: 'Location', dx:  30, dy:  10, color: '#95d5b2' },
  { id: 'stf',     label: 'Staff',    dx:   0, dy:  38, color: '#a8d5ba' },
]

// Human node sits above the hub
const HUMAN = { dx: 0, dy: -62 }

function polar(angleDeg, r, cx, cy) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

const W = 300, H = 300, CX = 150, CY = 150, R_OUTER = 114

export default function Visual02KnowledgeMap({ active }) {
  const [phase, setPhase] = useState(0)
  const reduced = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    setPhase(0)
    if (!active) return
    if (reduced.current) { setPhase(4); return }
    const t1 = setTimeout(() => setPhase(1), 150)
    const t2 = setTimeout(() => setPhase(2), 600)
    const t3 = setTimeout(() => setPhase(3), 1100)
    const t4 = setTimeout(() => setPhase(4), 1700)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [active])

  const humanAbsX = CX + HUMAN.dx
  const humanAbsY = CY + HUMAN.dy

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>

      <div style={{ position: 'relative', width: W, height: H }}>
        {/* ── SVG lines layer ── */}
        <svg
          width={W} height={H}
          viewBox={`0 0 ${W} ${H}`}
          aria-label="Knowledge routing diagram"
          style={{ position: 'absolute', inset: 0, overflow: 'visible', zIndex: 1 }}
        >
          {/* Dashed orbit rings */}
          {[R_OUTER, 72, 40].map((r, i) => (
            <circle key={i} cx={CX} cy={CY} r={r}
              fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={1} strokeDasharray="3 8"
            />
          ))}

          {/* Lines: outer → nearest inner */}
          {OUTER.map((n, i) => {
            const src  = polar(n.angle, R_OUTER, CX, CY)
            const inn  = INNER[i % INNER.length]
            const dst  = { x: CX + inn.dx, y: CY + inn.dy }
            return (
              <line key={n.id}
                x1={src.x} y1={src.y} x2={dst.x} y2={dst.y}
                stroke={n.color} strokeWidth={1}
                opacity={phase >= 4 ? 0.38 : 0}
                style={{ transition: 'opacity 0.5s ease', transitionDelay: `${i * 0.06}s` }}
              />
            )
          })}

          {/* Dashed line: hub → human */}
          <line
            x1={CX} y1={CY - 38}
            x2={humanAbsX} y2={humanAbsY + 14}
            stroke="#e57373" strokeWidth={1.5} strokeDasharray="5 4"
            opacity={phase >= 3 ? 0.7 : 0}
            style={{ transition: 'opacity 0.45s ease' }}
          />

          {/* Human target ring */}
          <circle cx={humanAbsX} cy={humanAbsY} r={26}
            fill="rgba(229,115,115,0.07)" stroke="rgba(229,115,115,0.3)"
            strokeWidth={1.5} strokeDasharray="4 4"
            opacity={phase >= 3 ? 1 : 0}
            style={{ transition: 'opacity 0.4s ease' }}
          />
        </svg>

        {/* ── Center hub ── */}
        <div style={{
          position: 'absolute', top: CY, left: CX,
          width: 76, height: 76, borderRadius: '50%',
          background: 'linear-gradient(135deg,#1a3d2e 0%,#2d6a4f 55%,#40916c 100%)',
          border: '2px solid rgba(255,255,255,0.14)',
          boxShadow: '0 0 36px rgba(64,145,108,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          zIndex: 4,
          opacity: phase >= 1 ? 1 : 0,
          transform: `translate(-50%,-50%) scale(${phase >= 1 ? 1 : 0.5})`,
          transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(.22,1,.36,1)',
        }}>
          <span style={{ fontSize: '0.46rem', fontWeight: 800, color: 'rgba(255,255,255,0.9)', textAlign: 'center', lineHeight: 1.3, letterSpacing: '0.07em' }}>
            CLINIC<br />KNOWLEDGE
          </span>
        </div>

        {/* ── Inner hub tags ── */}
        {INNER.map((h, i) => (
          <div key={h.id} style={{
            position: 'absolute',
            top: CY + h.dy, left: CX + h.dx,
            transform: 'translate(-50%,-50%)',
            zIndex: 3,
            opacity: phase >= 2 ? 1 : 0,
            scale: phase >= 2 ? '1' : '0.4',
            transition: 'opacity 0.4s ease, scale 0.4s cubic-bezier(.22,1,.36,1)',
            transitionDelay: `${i * 0.07}s`,
          }}>
            <div style={{
              background: `${h.color}18`, border: `1.5px solid ${h.color}45`,
              borderRadius: 6, padding: '2px 7px',
            }}>
              <span style={{ fontSize: '0.52rem', fontWeight: 700, color: h.color, letterSpacing: '0.04em' }}>
                {h.label}
              </span>
            </div>
          </div>
        ))}

        {/* ── Human node ── */}
        <div style={{
          position: 'absolute',
          top: humanAbsY, left: humanAbsX,
          transform: 'translate(-50%,-50%)',
          zIndex: 3,
          opacity: phase >= 3 ? 1 : 0,
          scale: phase >= 3 ? '1' : '0.4',
          transition: 'opacity 0.45s ease, scale 0.45s cubic-bezier(.22,1,.36,1)',
        }}>
          <div style={{
            background: 'rgba(229,115,115,0.16)',
            border: '1.5px solid rgba(229,115,115,0.5)',
            borderRadius: 8, padding: '4px 10px', whiteSpace: 'nowrap',
          }}>
            <span style={{ fontSize: '0.59rem', fontWeight: 700, color: '#e57373' }}>
              ⚕ Clinical → Human
            </span>
          </div>
        </div>

        {/* ── Outer question nodes ── */}
        {OUTER.map((n, i) => {
          const pos = polar(n.angle, R_OUTER, CX, CY)
          return (
            <div key={n.id} style={{
              position: 'absolute', top: pos.y, left: pos.x,
              transform: 'translate(-50%,-50%)',
              zIndex: 2,
              opacity: phase >= 3 ? 1 : 0,
              scale: phase >= 3 ? '1' : '0.3',
              transition: 'opacity 0.42s ease, scale 0.42s cubic-bezier(.22,1,.36,1)',
              transitionDelay: `${i * 0.08}s`,
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.055)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, padding: '4px 9px', whiteSpace: 'nowrap',
              }}>
                <span style={{ fontSize: '0.58rem', fontWeight: 600, color: 'rgba(255,255,255,0.62)' }}>
                  {n.label}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Handoff callout ── */}
      <div style={{
        width: '100%',
        background: 'rgba(229,115,115,0.07)', border: '1px solid rgba(229,115,115,0.22)',
        borderRadius: 10, padding: '9px 14px',
        display: 'flex', alignItems: 'center', gap: 10,
        opacity: phase >= 4 ? 1 : 0,
        transform: phase >= 4 ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        transitionDelay: '0.15s',
      }}>
        <span style={{ fontSize: '1rem' }} aria-hidden="true">⚕</span>
        <span style={{ fontSize: '0.67rem', color: 'rgba(229,115,115,0.82)', lineHeight: 1.55, fontWeight: 500 }}>
          Clinical questions always route to your qualified staff — never answered by AI.
        </span>
      </div>
    </div>
  )
}
