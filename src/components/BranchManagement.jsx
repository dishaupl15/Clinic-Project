import { useState } from 'react'

export default function BranchManagement() {
  const branches = [
    { name: 'Downtown Branch', location: 'Mumbai', hours: '08:00–20:00', availability: '6 slots', status: 'active', queue: 3, today: 24 },
    { name: 'Marina Branch', location: 'Pune', hours: '09:00–18:00', availability: '3 slots', status: 'active', queue: 1, today: 18 },
    { name: 'Airport Road Branch', location: 'Thane', hours: '08:30–21:00', availability: '9 slots', status: 'active', queue: 5, today: 31 },
  ]
  const [activeBranch, setActiveBranch] = useState(0)
  const branch = branches[activeBranch]

  return (
    <section className="section-pad" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '80px', alignItems: 'center',
        }} className="branch-grid">

          {/* Left — copy */}
          <div>
            <p className="text-label" style={{ marginBottom: '12px' }}>Multi-branch management</p>
            <h2 className="display-lg" style={{ marginBottom: '20px' }}>
              All branches,<br />one platform
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
              Patients contact the branch nearest to them. Front Desk knows each location's hours, team, pricing and availability — and routes every conversation to the right place.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
              {[
                { icon: '🗺️', text: 'Per-branch hours, pricing and availability' },
                { icon: '👥', text: 'Each branch has its own team access' },
                { icon: '📊', text: 'Central dashboard for all locations' },
                { icon: '🔀', text: 'Smart routing based on patient location' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <span style={{
                    fontSize: '1.1rem', width: 36, height: 36,
                    background: 'var(--color-surface)', borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    {item.icon}
                  </span>
                  <p style={{ color: 'var(--color-text)', fontSize: '0.95rem', lineHeight: 1.5, margin: 0, paddingTop: '7px' }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <a href="#trial" className="btn btn-primary">
              See it in action
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right — dashboard mockup */}
          <div>
            <div style={{
              background: 'var(--color-dark)',
              borderRadius: '18px', overflow: 'hidden',
              boxShadow: '0 24px 64px rgba(10,10,11,0.18)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              {/* Chrome bar */}
              <div style={{
                padding: '14px 20px',
                background: 'rgba(255,255,255,0.04)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['#ff5f57','#febc2e','#28c840'].map(c => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                  ))}
                </div>
                <span style={{ color: 'rgba(251,250,246,0.3)', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                  Front Desk — Branch Overview
                </span>
              </div>

              {/* Stats row */}
              <div key={activeBranch} className="branch-stats" style={{
                padding: '20px', display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                {[
                  { label: 'Active now',   value: branch.availability, color: 'var(--color-gold)'       },
                  { label: "Today's chats", value: branch.today,       color: 'var(--color-white)'      },
                  { label: 'Hours',        value: branch.hours,         color: 'var(--color-gold-light)' },
                ].map(stat => (
                  <div key={stat.label} style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderRadius: '10px', padding: '14px', textAlign: 'center',
                  }}>
                    <p style={{ margin: 0, fontWeight: 800, fontSize: '1.4rem', color: stat.color, letterSpacing: '-0.03em' }}>
                      {stat.value}
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.7rem', color: 'rgba(251,250,246,0.35)' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Branch list */}
              <div style={{ padding: '16px 20px 24px' }}>
                <p style={{ margin: '0 0 12px', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(251,250,246,0.28)' }}>
                  Branches
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {branches.map((branch, i) => (
                    <button key={i} type="button" onClick={() => setActiveBranch(i)} aria-pressed={i === activeBranch} style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: `1px solid ${i === activeBranch ? 'rgba(201,169,97,0.55)' : 'rgba(255,255,255,0.06)'}`,
                      borderRadius: '11px', padding: '14px 16px',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'space-between', gap: '12px',
                      color: 'inherit', font: 'inherit', textAlign: 'left', cursor: 'pointer',
                      transition: 'border-color 0.25s ease, background-color 0.25s ease',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: 7, height: 7, borderRadius: '50%',
                          background: 'var(--color-gold)',
                          boxShadow: '0 0 6px rgba(201,169,97,0.5)',
                        }} />
                        <span style={{ color: 'var(--color-white)', fontSize: '0.875rem', fontWeight: 500 }}>
                          {branch.name}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ margin: 0, fontSize: '0.68rem', color: 'rgba(251,250,246,0.3)' }}>Queue</p>
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.9rem', color: branch.queue > 3 ? 'var(--color-gold)' : 'rgba(251,250,246,0.7)' }}>
                            {branch.queue}
                          </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ margin: 0, fontSize: '0.68rem', color: 'rgba(251,250,246,0.3)' }}>Today</p>
                          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-white)' }}>
                            {branch.today}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes branchStatsIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .branch-stats { animation: branchStatsIn 0.35s cubic-bezier(.22,1,.36,1) both; }
        @media (max-width: 900px) {
          .branch-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}
