import { useEffect, useRef, useState } from 'react'

/*
  Visual 04 — Multi-branch convergence
  ──────────────────────────────────────
  4 branch cards positioned in a 2×2 grid. On activation:
    Phase 0 → cards visible, no lines
    Phase 1 → dashed lines from each branch to center appear
    Phase 2 → branch cards animate toward center (CSS transform on HTML divs)
    Phase 3 → central "ONE SYSTEM" node appears, branch cards fade out
    Phase 4 → orbit chips appear + shared/per-branch table shows

  Branch cards use HTML div overlays (not SVG <g>) so CSS transitions work reliably.
  SVG is used only for static decorations: lines, center circle, orbit chips.
*/

const BRANCHES = [
  { id: 'andheri', name: 'Andheri', color: '#40916c', col: 0, row: 0 },
  { id: 'bandra',  name: 'Bandra',  color: '#52b788', col: 1, row: 0 },
  { id: 'powai',   name: 'Powai',   color: '#74b49b', col: 0, row: 1 },
  { id: 'thane',   name: 'Thane',   color: '#95d5b2', col: 1, row: 1 },
]

const SHARED = ['Approved info', 'Pricing', 'Service knowledge']
const PER_BR = ['Calendar', 'Availability', 'Local hours']

// Layout constants (px)
const COL_X   = [60, 210]
const ROW_Y   = [55, 165]
const CX      = 135
const CY      = 110
const SVG_W   = 270
const SVG_H   = 230

function bpos(col, row) { return { x: COL_X[col], y: ROW_Y[row] } }

export default function Visual04Branches({ active }) {
  const [phase, setPhase] = useState(0)
  const reduced = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    setPhase(0)
    if (!active) return
    if (reduced.current) { setPhase(4); return }
    const t1 = setTimeout(() => setPhase(1), 350)
    const t2 = setTimeout(() => setPhase(2), 1050)
    const t3 = setTimeout(() => setPhase(3), 1750)
    const t4 = setTimeout(() => setPhase(4), 2400)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [active])

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Diagram ── */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: SVG_W, height: SVG_H }}>

          {/* SVG: lines + center circle + orbit chips */}
          <svg
            width={SVG_W} height={SVG_H}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            aria-label="Branch convergence diagram"
            style={{ position: 'absolute', inset: 0, overflow: 'visible', zIndex: 1 }}
          >
            {/* Connector lines */}
            {BRANCHES.map(b => {
              const p = bpos(b.col, b.row)
              return (
                <line key={b.id}
                  x1={p.x} y1={p.y} x2={CX} y2={CY}
                  stroke={b.color} strokeWidth={1.5} strokeDasharray="4 4"
                  opacity={phase >= 1 ? 0.55 : 0}
                  style={{ transition: 'opacity 0.5s ease' }}
                />
              )
            })}

            {/* Outer glow ring */}
            <circle cx={CX} cy={CY} r={46}
              fill="none" stroke="rgba(64,145,108,0.18)" strokeWidth={1.5} strokeDasharray="3 5"
              opacity={phase >= 3 ? 1 : 0}
              style={{ transition: 'opacity 0.5s ease' }}
            />

            {/* Central circle */}
            <circle cx={CX} cy={CY} r={36}
              fill="url(#brGrad)" stroke="rgba(64,145,108,0.55)" strokeWidth={2}
              opacity={phase >= 3 ? 1 : 0}
              style={{ transition: 'opacity 0.6s ease' }}
            />
            <text x={CX} y={CY - 4} textAnchor="middle"
              fontSize="7.5" fontWeight="800" fill="white" fontFamily="Manrope,sans-serif" letterSpacing="0.3"
              opacity={phase >= 3 ? 1 : 0}
              style={{ transition: 'opacity 0.6s ease' }}
            >
              ONE SYSTEM
            </text>
            <text x={CX} y={CY + 10} textAnchor="middle"
              fontSize="6.5" fontWeight="600" fill="rgba(255,255,255,0.5)" fontFamily="Manrope,sans-serif"
              opacity={phase >= 3 ? 1 : 0}
              style={{ transition: 'opacity 0.6s ease' }}
            >
              4 branches
            </text>

            {/* Orbit branch-name chips */}
            {BRANCHES.map((b, i) => {
              const angles = [-140, -40, 140, 40]
              const rad = ((angles[i] - 90) * Math.PI) / 180
              const lx = CX + 68 * Math.cos(rad)
              const ly = CY + 68 * Math.sin(rad)
              return (
                <g key={`chip-${b.id}`}
                  opacity={phase >= 4 ? 1 : 0}
                  style={{ transition: 'opacity 0.4s ease', transitionDelay: `${i * 0.1}s` }}
                >
                  <circle cx={lx} cy={ly} r={13}
                    fill="rgba(22,46,30,0.9)" stroke={b.color} strokeWidth={1.5}
                  />
                  <text x={lx} y={ly + 3.5} textAnchor="middle"
                    fontSize="6" fontWeight="700" fill={b.color} fontFamily="Manrope,sans-serif"
                  >
                    {b.name.substring(0, 3)}
                  </text>
                </g>
              )
            })}

            <defs>
              <radialGradient id="brGrad" cx="50%" cy="40%" r="60%">
                <stop offset="0%"   stopColor="#2d6a4f" />
                <stop offset="100%" stopColor="#0f2a1e" />
              </radialGradient>
            </defs>
          </svg>

          {/* HTML div branch cards — CSS transforms work here */}
          {BRANCHES.map(b => {
            const base     = bpos(b.col, b.row)
            const merged   = phase >= 2
            const fadedOut = phase >= 3
            // When merging: translate toward center
            const tx = merged ? CX - base.x : 0
            const ty = merged ? CY - base.y : 0
            return (
              <div key={b.id} style={{
                position: 'absolute',
                top:  base.y,
                left: base.x,
                transform:  `translate(-50%, -50%) translate(${tx}px, ${ty}px)`,
                transition: 'transform 0.7s cubic-bezier(.22,1,.36,1), opacity 0.45s ease',
                opacity:    fadedOut ? 0 : 1,
                pointerEvents: 'none',
                zIndex: 2,
              }}>
                <div style={{
                  background: '#152a1e',
                  border: `1.5px solid ${b.color}`,
                  borderRadius: 8, padding: '5px 12px',
                  whiteSpace: 'nowrap',
                  boxShadow: `0 0 12px ${b.color}30`,
                }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.01em' }}>
                    {b.name}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Shared vs per-branch info ── */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10,
        opacity: phase >= 4 ? 1 : 0,
        transform: phase >= 4 ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        transitionDelay: '0.1s',
      }}>
        <div style={{ background: 'rgba(64,145,108,0.1)', border: '1px solid rgba(64,145,108,0.25)', borderRadius: 10, padding: '11px 13px' }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.57rem', fontWeight: 800, color: '#40916c', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Shared across all
          </p>
          {SHARED.map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#40916c', flexShrink: 0 }} />
              <span style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.3 }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '11px 13px' }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.57rem', fontWeight: 800, color: 'rgba(255,255,255,0.32)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Per branch
          </p>
          {PER_BR.map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.38)', lineHeight: 1.3 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
