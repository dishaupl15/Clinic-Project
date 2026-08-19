export default function FinalCTA() {
  return (
    <section style={{
      background: 'var(--color-black)',
      position: 'relative',
      overflow: 'hidden',
      padding: '120px 0',
    }}>
      {/* Subtle grid */}
      <div aria-hidden="true" className="cta-grid" style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '52px 52px',
      }} />

      {/* Gold ambient glow — restrained */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(201,169,97,0.10) 0%, transparent 65%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        {/* Brand mark */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '36px',
        }}>
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="9" fill="rgba(201,169,97,0.15)"/>
            <path d="M9 10h14v2H9zM9 15h10v2H9zM9 20h7v2H9z" fill="rgba(255,255,255,0.9)"/>
            <circle cx="23" cy="21" r="4.5" fill="var(--color-gold)"/>
            <path d="M21.5 21h3M23 19.5v3" stroke="var(--color-black)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={{ color: 'var(--color-white)', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.03em' }}>
            Front<span style={{ color: 'var(--color-gold)' }}>Desk</span>
          </span>
        </div>

        {/* Headline */}
        <h2 style={{
          fontFamily: 'var(--font-sans)', fontWeight: 800,
          fontSize: 'clamp(2.2rem, 5vw, 4rem)',
          lineHeight: 1.06, letterSpacing: '-0.04em',
          color: 'var(--color-white)',
          maxWidth: '780px', margin: '0 auto 20px',
        }}>
          Your patients are already messaging.<br />
          <span style={{ color: 'var(--color-gold)' }}>Make sure someone answers.</span>
        </h2>

        <p style={{
          color: 'rgba(251,250,246,0.5)',
          fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
          lineHeight: 1.75, maxWidth: '480px', margin: '0 auto 48px',
        }}>
          Give routine conversations a dependable home, while keeping clinical judgment with your team.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#" className="btn btn-primary btn-lg">
            Start 30-day free trial
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path d="M3 7.5h9M9 4l4 3.5L9 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="mailto:hello@frontdesk.ai" className="btn btn-lg" style={{
            background: 'rgba(255,255,255,0.07)',
            color: 'var(--color-white)',
            border: '1.5px solid rgba(255,255,255,0.14)',
          }}>
            Talk to sales
          </a>
        </div>

        <p style={{ marginTop: '28px', color: 'rgba(251,250,246,0.3)', fontSize: '0.8rem' }}>
          No credit card required · Full access · Cancel anytime
        </p>
      </div>

      <style>{`
        @keyframes ctaGridDrift {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(26px, 18px, 0); }
        }
        .cta-grid {
          animation: ctaGridDrift 38s ease-in-out infinite alternate;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-grid { animation: none; }
        }
      `}</style>
    </section>
  )
}
