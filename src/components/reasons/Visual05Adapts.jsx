import { useState } from 'react'
import { clinicTypes } from '../../data/siteData'

/*
  Visual 05 — Clinic type configurator
  ──────────────────────────────────────
  6 type buttons in a 3×2 grid. Selecting one updates:
  - Chat preview (patient question + AI response, re-animates with key)
  - Service name + slot pills in footer
  - Stat strip below
  Feels like a real product configurator.
*/

export default function Visual05Adapts({ active: _active }) {
  const [sel, setSel] = useState(0)
  const c = clinicTypes[sel]

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>

      {/* ── Type selector ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>
        {clinicTypes.map((ct, i) => (
          <button
            key={ct.id}
            onClick={() => setSel(i)}
            aria-pressed={i === sel}
            style={{
              fontFamily: 'var(--font-sans)',
              padding: '7px 4px',
              borderRadius: 8,
              border: `1.5px solid ${i === sel ? ct.accentLight : 'rgba(255,255,255,0.07)'}`,
              background: i === sel ? `${ct.accentLight}1c` : 'rgba(255,255,255,0.03)',
              color: i === sel ? ct.accentLight : 'rgba(255,255,255,0.43)',
              fontSize: '0.61rem',
              fontWeight: i === sel ? 700 : 500,
              cursor: 'pointer',
              transition: 'all 0.22s ease',
              textAlign: 'center',
              lineHeight: 1.3,
              letterSpacing: '-0.01em',
            }}
          >
            {ct.name.replace(' Clinic', '').replace(' Care', '')}
          </button>
        ))}
      </div>

      {/* ── Chat preview (key on clinic id → re-mounts on change → re-animates) ── */}
      <div
        key={c.id}
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 12,
          overflow: 'hidden',
          animation: 'fdFadeUp 0.3s ease both',
        }}
      >
        {/* WhatsApp header */}
        <div style={{
          background: 'var(--color-dark)', padding: '9px 13px',
          display: 'flex', alignItems: 'center', gap: 9,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: `linear-gradient(135deg,${c.accentLight},${c.accent})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.65rem', fontWeight: 800, color: '#fff', flexShrink: 0,
          }}>
            {c.name[0]}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.71rem', fontWeight: 700, color: '#fff' }}>{c.name}</div>
            <div style={{ fontSize: '0.57rem', color: 'rgba(255,255,255,0.6)' }}>AI · Online now</div>
          </div>
          <span style={{
            fontSize: '0.54rem', fontWeight: 700,
            color: c.accentLight, background: `${c.accentLight}28`,
            padding: '2px 8px', borderRadius: 100,
          }}>
            {c.tag}
          </span>
        </div>

        {/* Messages */}
        <div style={{
          background: '#ece5dd', padding: 10,
          display: 'flex', flexDirection: 'column', gap: 7, minHeight: 96,
        }}>
          {/* Patient (right) */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{
              background: 'var(--color-gold-light)', borderRadius: '10px 10px 2px 10px',
              padding: '6px 10px', fontSize: '0.67rem', lineHeight: 1.45,
              maxWidth: '88%', color: '#1c1c1e', boxShadow: '0 1px 2px rgba(0,0,0,.07)',
            }}>
              {c.patientQuestion}
            </div>
          </div>

          {/* AI (left) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5 }}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
              background: `${c.accentLight}2e`, border: `1.5px solid ${c.accentLight}50`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.48rem', fontWeight: 800, color: c.accentLight,
            }}>
              AI
            </div>
            <div style={{
              background: '#fff', borderRadius: '10px 10px 10px 2px',
              padding: '6px 10px', fontSize: '0.67rem', lineHeight: 1.45,
              maxWidth: '85%', color: '#1c1c1e', boxShadow: '0 1px 2px rgba(0,0,0,.07)',
              borderLeft: `2.5px solid ${c.accentLight}`,
            }}>
              {c.aiResponse}
            </div>
          </div>
        </div>

        {/* Footer: service + slots */}
        <div style={{
          background: '#fff', borderTop: '1px solid rgba(0,0,0,0.05)',
          padding: '7px 12px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 6,
        }}>
          <span style={{ fontSize: '0.63rem', fontWeight: 700, color: c.accent }}>{c.service}</span>
          <div style={{ display: 'flex', gap: 5 }}>
            {c.appointmentSlots.slice(0, 2).map((slot, i) => (
              <span key={i} style={{
                fontSize: '0.56rem', fontWeight: 600, color: c.accent,
                background: c.bg, padding: '2px 7px', borderRadius: 100,
                border: `1px solid ${c.accent}22`,
              }}>
                {slot}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Stat strip ── */}
      <div style={{
        background: `${c.accentLight}12`, border: `1px solid ${c.accentLight}28`,
        borderRadius: 8, padding: '8px 13px',
        fontSize: '0.67rem', color: c.accentLight, fontWeight: 600,
        textAlign: 'center', transition: 'all 0.3s ease',
      }}>
        {c.stat}
      </div>
    </div>
  )
}
