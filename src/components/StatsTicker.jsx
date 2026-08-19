const items = [
  { stat: '94%',   label: 'Queries answered instantly' },
  { stat: '3 min', label: 'Average response time' },
  { stat: '24/7',  label: 'Always-on availability' },
  { stat: '0',     label: 'Missed after-hours enquiries' },
  { stat: '5×',    label: 'Staff focus on care' },
  { stat: '100%',  label: 'Clinic-controlled knowledge' },
  { stat: '1 tap', label: 'Staff takeover anytime' },
  { stat: '∞',     label: 'Branch-aware replies' },
]

const ticker = [...items, ...items]

export default function StatsTicker() {
  return (
    <>
      <style>{`
        @keyframes tickerScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: tickerScroll 36s linear infinite;
          will-change: transform;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .ticker-track { animation: none; }
        }
      `}</style>

      {/*
        Wrapper creates a smooth colour bridge:
        top half bleeds from Hero ivory → black,
        bottom half bleeds from black → ProblemSection white.
        The ticker sits on top of this bridge.
      */}
      <div style={{ position: 'relative', background: '#0A0A0B' }}>

        {/* Top bridge: ivory → black */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -72, left: 0, right: 0,
            height: 72,
            background: 'linear-gradient(to bottom, #F4F1E8 0%, #0A0A0B 100%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Bottom bridge: black → white */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: -72, left: 0, right: 0,
            height: 72,
            background: 'linear-gradient(to bottom, #0A0A0B 0%, #FBFAF6 100%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* The ticker band */}
        <div
          aria-label="Product capabilities"
          style={{
            position: 'relative',
            zIndex: 1,
            overflow: 'hidden',
            height: 56,
            display: 'flex',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Left / right horizontal fades */}
          <div aria-hidden="true" style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
            background: 'linear-gradient(90deg, #0A0A0B, transparent)',
            pointerEvents: 'none',
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2,
            background: 'linear-gradient(270deg, #0A0A0B, transparent)',
            pointerEvents: 'none',
          }} />

          <div className="ticker-track">
            {ticker.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 48,
                  padding: '0 48px',
                  flexShrink: 0,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--color-gold)',
                    letterSpacing: '0.02em',
                    fontVariantNumeric: 'tabular-nums',
                  }}>
                    {item.stat}
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: 'rgba(251,250,246,0.55)',
                    letterSpacing: '0.01em',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.label}
                  </span>
                </div>
                <div aria-hidden="true" style={{
                  width: 3, height: 3, borderRadius: '50%',
                  background: 'rgba(201,169,97,0.35)',
                  flexShrink: 0,
                }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
