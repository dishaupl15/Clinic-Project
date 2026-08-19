import { useEffect, useRef, useState } from 'react'

/*
  Visual 06 — Interactive ROI calculator
  ────────────────────────────────────────
  Three custom sliders drive live output calculations.
  All outputs are clearly labelled as estimates.
  No false claims.

  Slider pattern: invisible native <input type="range"> overlaid on
  a custom visual track + thumb. Captures all pointer events correctly.
*/

function fmt(n) {
  if (n >= 10000) return `AED ${(n / 1000).toFixed(0)}k`
  if (n >= 1000)  return `AED ${(n / 1000).toFixed(1)}k`
  return `AED ${Math.round(n)}`
}

const PRODUCT_COST = 699

function useAnimatedNumber(target, duration = 360) {
  const [value, setValue] = useState(target)
  const previous = useRef(target)

  useEffect(() => {
    const start = previous.current
    const delta = target - start
    const startedAt = performance.now()
    let frame = 0
    const tick = now => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(start + delta * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
      else previous.current = target
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

export default function Visual06ROI() {
  const [treatVal,  setTreatVal]  = useState(400)
  const [missed,    setMissed]    = useState(30)
  const [recPct,    setRecPct]    = useState(60)

  const recovered   = Math.round(missed * (recPct / 100))
  const revenue     = recovered * treatVal
  const roi         = revenue > 0 ? Math.round(((revenue - PRODUCT_COST) / PRODUCT_COST) * 100) : 0
  const animatedRecovered = Math.round(useAnimatedNumber(recovered))
  const animatedRevenue = Math.round(useAnimatedNumber(revenue))
  const animatedRoi = Math.round(useAnimatedNumber(roi))
  const roiPositive = roi > 0

  const sliders = [
    { label: 'Avg. treatment value',    val: treatVal, set: setTreatVal, min: 100, max: 3000, step: 50,  display: `AED ${treatVal}`, accent: '#C9A961' },
    { label: 'Missed enquiries / month', val: missed,  set: setMissed,   min: 5,   max: 200,  step: 5,   display: String(missed),    accent: '#E7DFC9' },
    { label: 'Estimated recovery %',    val: recPct,   set: setRecPct,   min: 10,  max: 90,   step: 5,   display: `${recPct}%`,      accent: '#D6BA78' },
  ]

  const outputs = [
    { label: 'Enquiries recovered',         value: `${animatedRecovered} / month`, color: '#E7DFC9',               note: null,       highlight: false },
    { label: 'Potential recovered revenue',  value: fmt(animatedRevenue),           color: '#C9A961',               note: 'estimate', highlight: false },
    { label: 'Front Desk — Growth plan',     value: `AED ${PRODUCT_COST} / mo`, color: 'rgba(255,255,255,0.32)', note: null,  highlight: false },
    { label: 'Potential ROI',               value: animatedRoi > 0 ? `+${animatedRoi}%` : `${animatedRoi}%`, color: roiPositive ? '#C9A961' : 'rgba(255,255,255,0.28)', note: 'estimate', highlight: roiPositive },
  ]

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Header row */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <span style={{ fontSize: '0.61rem', fontWeight: 800, color: 'rgba(255,255,255,0.32)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Estimated ROI calculator
        </span>
        <span style={{
          fontSize: '0.56rem', fontWeight: 600, color: 'rgba(255,255,255,0.2)',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 5, padding: '2px 7px',
        }}>
          Estimates only
        </span>
      </div>

      {/* Sliders */}
      {sliders.map(s => {
        const pct = ((s.val - s.min) / (s.max - s.min)) * 100
        return (
          <div key={s.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
              <span style={{ fontSize: '0.67rem', color: 'rgba(255,255,255,0.48)', fontWeight: 500 }}>{s.label}</span>
              <span style={{ fontSize: '0.69rem', fontWeight: 700, color: s.accent, fontVariantNumeric: 'tabular-nums' }}>
                {s.display}
              </span>
            </div>
            {/* Custom track */}
            <div style={{ position: 'relative', height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.08)' }}>
              {/* Filled portion */}
              <div style={{
                position: 'absolute', left: 0, top: 0,
                width: `${pct}%`, height: '100%',
                borderRadius: 2,
                background: `linear-gradient(90deg,${s.accent},${s.accent}bb)`,
                transition: 'none',
                pointerEvents: 'none',
              }} />
              {/* Visual thumb */}
              <div style={{
                position: 'absolute', top: '50%',
                left: `${pct}%`,
                transform: 'translate(-50%,-50%)',
                width: 14, height: 14, borderRadius: '50%',
                background: s.accent,
                boxShadow: `0 0 0 3px ${s.accent}30, 0 2px 6px rgba(0,0,0,0.3)`,
                pointerEvents: 'none',
                transition: 'none',
              }} />
              {/* Native input — invisible, captures all events */}
              <input
                type="range"
                min={s.min} max={s.max} step={s.step}
                value={s.val}
                onChange={e => s.set(Number(e.target.value))}
                aria-label={s.label}
              />
            </div>
          </div>
        )
      })}

      {/* Output table */}
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12, overflow: 'hidden',
      }}>
        {outputs.map((row, i, arr) => (
          <div key={row.label} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '10px 14px',
            borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            background: row.highlight ? 'rgba(200,169,110,0.07)' : 'transparent',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.67rem', color: 'rgba(255,255,255,0.43)' }}>{row.label}</span>
              {row.note && (
                <span style={{
                  fontSize: '0.51rem', fontWeight: 700, color: 'rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.05)', borderRadius: 3, padding: '1px 5px',
                  letterSpacing: '0.04em', textTransform: 'uppercase',
                }}>
                  {row.note}
                </span>
              )}
            </div>
            <span style={{
              fontSize: '0.77rem', fontWeight: 700, color: row.color,
              fontVariantNumeric: 'tabular-nums', transition: 'color 0.2s ease',
            }}>
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p style={{ margin: 0, fontSize: '0.59rem', color: 'rgba(255,255,255,0.2)', lineHeight: 1.65 }}>
        ⚠ Illustrative estimates only. Actual results depend on your clinic's patient volume, enquiry quality, and operational context.
      </p>
    </div>
  )
}
