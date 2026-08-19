import { useState, useEffect, useRef } from 'react'
import { clinicTypes } from '../data/siteData'

function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

export default function ClinicShowcase() {
  const [active, setActive]             = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const [sectionRef, inView]            = useInView(0.15)

  const switchTo = (i) => {
    if (i === active || transitioning) return
    setTransitioning(true)
    setTimeout(() => { setActive(i); setTransitioning(false) }, 260)
  }

  const clinic = clinicTypes[active]

  return (
    <>
      <style>{`
        @keyframes imgReveal {
          from { opacity: 0; transform: scale(1.04); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes convoIn {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .cs-pill {
          cursor: pointer;
          transition: all 0.2s cubic-bezier(.4,0,.2,1);
          white-space: nowrap; flex-shrink: 0;
          font-family: var(--font-sans);
          font-size: 0.82rem;
          padding: 9px 20px;
          border-radius: 100px;
          border: 1.5px solid var(--color-border);
          background: var(--color-white);
          color: var(--color-muted);
          font-weight: 500;
          box-shadow: 0 1px 3px rgba(10,10,11,.05);
        }
        .cs-pill:hover:not(.cs-pill--active) {
          border-color: var(--color-gold);
          color: var(--color-text);
          background: var(--color-gold-light);
        }
        .cs-pill--active {
          background: var(--color-black) !important;
          color: var(--color-gold) !important;
          border-color: var(--color-black) !important;
          font-weight: 700 !important;
          box-shadow: 0 4px 14px rgba(10,10,11,0.18) !important;
        }
        .img-reveal { animation: imgReveal 0.5s cubic-bezier(.22,1,.36,1) both; }
        .convo-in   { animation: convoIn  0.45s cubic-bezier(.22,1,.36,1) both; }

        @media (max-width: 1024px) {
          .cs-main-grid      { grid-template-columns: 1fr !important; }
          .cs-image-col      { min-height: 280px !important; max-height: 320px !important; }
          .cs-content-col    { padding: 28px !important; }
        }
        @media (max-width: 640px) {
          .cs-convo-block    { display: none !important; }
        }
        .cs-pill-row::-webkit-scrollbar { display: none; }
      `}</style>

      <section
        id="clinics"
        ref={sectionRef}
        style={{
          background: 'var(--color-bg)',
          padding: '104px 0 112px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Subtle texture */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(10,10,11,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(10,10,11,0.03) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 100% 60% at 50% 100%,black 0%,transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 100% 60% at 50% 100%,black 0%,transparent 70%)',
        }} />

        <div className="container" style={{
          position: 'relative', zIndex: 1,
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(20px)',
          transition: 'opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1)',
        }}>

          {/* ── Section header ── */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '48px', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ maxWidth: '520px' }}>
              <p className="text-label" style={{ marginBottom: '12px' }}>Built around how clinics actually work</p>
              <h2 className="display-lg" style={{ margin: 0 }}>
                Every specialty,<br />
                <span style={{ color: 'var(--color-gold)' }}>handled precisely</span>
              </h2>
            </div>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '340px' }}>
              Front Desk adapts to each clinic's vocabulary, services and patient expectations — not a one-size-fits-all chatbot.
            </p>
          </div>

          {/* ── Pill selector ── */}
          <div
            className="cs-pill-row"
            style={{
              display: 'flex', gap: '8px', overflowX: 'auto',
              paddingBottom: '4px', marginBottom: '28px',
              scrollbarWidth: 'none', msOverflowStyle: 'none',
            }}
          >
            {clinicTypes.map((c, i) => (
              <button
                key={c.id}
                className={`cs-pill${i === active ? ' cs-pill--active' : ''}`}
                onClick={() => switchTo(i)}
                aria-pressed={i === active}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* ── Main showcase card ── */}
          <div
            className="cs-main-grid"
            style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              borderRadius: '20px', overflow: 'hidden',
              border: '1px solid var(--color-border)',
              boxShadow: '0 2px 4px rgba(10,10,11,.04), 0 8px 32px rgba(10,10,11,.07), 0 32px 80px rgba(10,10,11,.05)',
              background: 'var(--color-white)',
              minHeight: '480px',
            }}
          >
            {/* ── Image column ── */}
            <div className="cs-image-col" style={{ position: 'relative', overflow: 'hidden', minHeight: '480px' }}>
              <img
                key={`img-${clinic.id}`}
                src={clinic.image}
                alt={`${clinic.name} clinical environment`}
                className="img-reveal"
                style={{
                  position: 'absolute', inset: 0, width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'center', display: 'block',
                  opacity: transitioning ? 0 : 1,
                  transition: 'opacity 0.26s ease',
                }}
              />

              {/* Dark gradient overlay — bottom heavy for text legibility */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, rgba(10,10,11,0.15) 0%, rgba(10,10,11,0.0) 40%, rgba(10,10,11,0.55) 100%)',
              }} />

              {/* Top: specialty badge */}
              <div style={{
                position: 'absolute', top: '20px', left: '20px',
                background: 'rgba(10,10,11,0.55)',
                backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                borderRadius: '100px', padding: '6px 14px',
                display: 'flex', alignItems: 'center', gap: '8px',
                border: '1px solid rgba(201,169,97,0.3)',
              }}>
                <span style={{
                  width: '7px', height: '7px', borderRadius: '50%',
                  background: 'var(--color-gold)',
                  boxShadow: '0 0 6px rgba(201,169,97,0.7)',
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-gold)', letterSpacing: '0.05em' }}>
                  {clinic.tag}
                </span>
              </div>

              {/* Bottom: stat card */}
              <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                <div style={{
                  background: 'rgba(10,10,11,0.65)',
                  backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(201,169,97,0.2)',
                  borderRadius: '12px', padding: '14px 16px',
                }}>
                  <p style={{ margin: '0 0 4px', fontSize: '0.62rem', fontWeight: 700, color: 'rgba(201,169,97,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Example workflow
                  </p>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: '0.85rem', color: '#fff', lineHeight: 1.4 }}>
                    {clinic.stat}
                  </p>
                </div>
              </div>
            </div>

            {/* ── Content column ── */}
            <div
              className="cs-content-col"
              style={{
                padding: '44px',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                background: 'var(--color-white)',
                opacity: transitioning ? 0 : 1,
                transform: transitioning ? 'translateX(8px)' : 'translateX(0)',
                transition: 'opacity 0.26s ease, transform 0.26s ease',
              }}
            >
              {/* Tag chip */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                background: 'var(--color-gold-light)',
                borderRadius: '7px', padding: '5px 11px',
                marginBottom: '18px', width: 'fit-content',
                border: '1px solid rgba(201,169,97,0.3)',
              }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--color-gold)' }} />
                <span style={{ fontWeight: 700, fontSize: '0.68rem', color: 'var(--color-gold-dark)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {clinic.tag}
                </span>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-sans)', fontWeight: 800,
                fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)',
                lineHeight: 1.15, letterSpacing: '-0.03em',
                color: 'var(--color-text)', marginBottom: '12px',
              }}>
                Front Desk for<br />{clinic.name}
              </h3>

              <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.72, marginBottom: '24px' }}>
                {clinic.description}
              </p>

              {/* ── Conversation preview ── */}
              <div
                className="cs-convo-block"
                key={`convo-${clinic.id}`}
                style={{
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '13px', overflow: 'hidden',
                  marginBottom: '20px',
                }}
              >
                {/* WhatsApp header */}
                <div style={{
                  background: 'var(--color-dark)', padding: '9px 14px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <svg width="14" height="14" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M11 2C6.03 2 2 6.03 2 11c0 1.7.46 3.28 1.26 4.64L2 20l4.55-1.22A8.96 8.96 0 0011 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z" fill="var(--color-gold)"/>
                  </svg>
                  <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.72rem' }}>{clinic.name}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)' }}>Front Desk AI</span>
                </div>

                {/* Messages */}
                <div style={{ padding: '11px', background: '#ece5dd', display: 'flex', flexDirection: 'column', gap: '7px' }}>
                  <div className="convo-in" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{
                      background: 'var(--color-gold-light)', borderRadius: '12px 12px 3px 12px',
                      padding: '7px 10px', fontSize: '0.74rem', lineHeight: 1.45,
                      maxWidth: '86%', color: '#1c1c1e', boxShadow: '0 1px 2px rgba(0,0,0,.07)',
                    }}>
                      {clinic.patientQuestion}
                    </div>
                  </div>
                  <div className="convo-in" style={{ display: 'flex', justifyContent: 'flex-start', animationDelay: '0.14s' }}>
                    <div style={{
                      background: '#fff', borderRadius: '12px 12px 12px 3px',
                      padding: '7px 10px', fontSize: '0.74rem', lineHeight: 1.45,
                      maxWidth: '88%', color: '#1c1c1e',
                      /* Gold left border — consistent with our design system */
                      borderLeft: '3px solid #C9A961',
                      boxShadow: '0 1px 2px rgba(0,0,0,.07)',
                    }}>
                      <p style={{ margin: '0 0 2px', fontSize: '0.56rem', fontWeight: 800, color: '#9F7E32', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                        FRONT DESK AI
                      </p>
                      {clinic.aiResponse}
                    </div>
                  </div>
                </div>

                {/* Service footer */}
                <div style={{
                  padding: '9px 12px', borderTop: '1px solid var(--color-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'var(--color-white)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-gold)' }} />
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text)' }}>{clinic.service}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {clinic.appointmentSlots.slice(0, 2).map((slot, i) => (
                      <span key={i} style={{
                        fontSize: '0.6rem', fontWeight: 600,
                        color: 'var(--color-gold-dark)',
                        background: 'var(--color-gold-light)',
                        padding: '3px 8px', borderRadius: '100px',
                        border: '1px solid rgba(201,169,97,0.3)',
                      }}>
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feature chips */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['Instant replies', 'Booking', 'Pricing', 'Branch routing'].map((f) => (
                  <span key={f} style={{
                    fontSize: '0.71rem', fontWeight: 600,
                    color: 'var(--color-text)',
                    background: 'var(--color-surface)',
                    padding: '5px 11px', borderRadius: '100px',
                    border: '1px solid var(--color-border)',
                  }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Navigation dots ── */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
            {clinicTypes.map((_, i) => (
              <button
                key={i}
                onClick={() => switchTo(i)}
                aria-label={`Switch to ${clinicTypes[i].name}`}
                style={{
                  width: i === active ? '24px' : '8px',
                  height: '8px', borderRadius: '4px',
                  background: i === active ? 'var(--color-gold)' : 'var(--color-border)',
                  border: 'none', padding: 0, cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(.22,1,.36,1)',
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
