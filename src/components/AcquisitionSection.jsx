import { useEffect, useRef, useState } from 'react'

/* ─── Data ──────────────────────────────────────────────────────────── */
export const ACQUISITION_ITEMS = [
  {
    id: 'walk-ins',
    title: 'Walk-ins',
    short: 'Convert offline visitors into leads and follow-ups.',
    description:
      'Turn offline visitors into trackable leads and follow-ups. Capture walk-in enquiries through a simple intake flow so no potential patient slips through without a record.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3 19c0-4 2.7-6 6-6s6 2 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M17 10l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 13H14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
    accent: '#C9A961',
  },
  {
    id: 'whatsapp-outbound',
    title: 'WhatsApp Outbound',
    short: 'Reach potential clinic customers directly through WhatsApp.',
    description:
      'Reach potential customers directly with personalised WhatsApp outreach. Send targeted messages at the right moment and convert interest into booked appointments.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2C6.03 2 2 6.03 2 11c0 1.7.46 3.28 1.26 4.64L2 20l4.55-1.22A8.96 8.96 0 0011 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 11.5s.5 1.5 3 1.5 3-1.5 3-1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="8.5" cy="9.5" r="0.8" fill="currentColor"/>
        <circle cx="13.5" cy="9.5" r="0.8" fill="currentColor"/>
      </svg>
    ),
    accent: '#4caf7d',
  },
  {
    id: 'meta-ads',
    title: 'Click-to-WhatsApp Meta Ads',
    short: 'Turn Facebook and Instagram ad clicks into WhatsApp conversations.',
    description:
      'Convert Facebook and Instagram traffic into direct WhatsApp conversations. Meta ad clicks land patients straight into a pre-filled WhatsApp chat — no forms, no friction.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="2" y="5" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M7 11l3 3 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="17" cy="5" r="3" fill="currentColor"/>
        <path d="M16 5h2M17 4v2" stroke="white" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    accent: '#5B8DEF',
  },
  {
    id: 'partnerships',
    title: 'Distributor & Vendor Partnerships',
    short: 'Grow through trusted distributors, vendors, and referral partners.',
    description:
      'Build referral relationships with distributors, vendors, and business partners. Expand your reach through a network that sends qualified prospects directly to your clinic.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M4 14s0-2 3-2 3 2 3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M12 14s0-2 3-2 3 2 3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="7" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="15" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M9.5 9.5l3 0" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 1.5" strokeLinecap="round"/>
      </svg>
    ),
    accent: '#C9A961',
  },
  {
    id: 'owner-communities',
    title: 'Owner Communities',
    short: 'Reach clinic, dental, and gym owners through relevant communities.',
    description:
      'Connect with clinic and business owners through relevant communities. Peer recommendations inside trusted owner groups drive high-intent leads that convert better than cold outreach.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="8" r="3" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="5" cy="10" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="17" cy="10" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M1 19c0-3 1.8-4.5 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M21 19c0-3-1.8-4.5-4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 19c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
    accent: '#D6BA78',
  },
  {
    id: 'free-trial',
    title: 'Free for 30 Days',
    short: 'Try the platform free for 30 days and experience its value.',
    description:
      'Give new customers a risk-free 30-day experience before conversion. Remove hesitation entirely — let the product demonstrate its own value before any commitment is made.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M3 9h16" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 3v4M14 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="11" cy="14" r="2.5" fill="currentColor" opacity="0.25"/>
        <path d="M10 14l1 1 2-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: '#C9A961',
  },
]

/* ─── useInView ─────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

/* ─── Card ──────────────────────────────────────────────────────────── */
function AcqCard({ item, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const delay = index * 0.07

  return (
    <a
      href={`#${item.id}`}
      id={`acq-card-${item.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: '28px 26px',
        background: hovered ? 'var(--color-white)' : 'var(--color-bg)',
        border: `1px solid ${hovered ? `${item.accent}44` : 'var(--color-border)'}`,
        borderRadius: 16,
        textDecoration: 'none',
        cursor: 'pointer',
        transform: inView
          ? hovered ? 'translateY(-4px)' : 'translateY(0)'
          : 'translateY(20px)',
        opacity: inView ? 1 : 0,
        boxShadow: hovered
          ? `0 8px 28px rgba(10,10,11,0.09), 0 0 0 1px ${item.accent}22`
          : 'var(--shadow-sm)',
        transition: `opacity 0.55s ${delay}s ease, transform 0.55s ${delay}s cubic-bezier(0.22,1,0.36,1), box-shadow 0.22s ease, border-color 0.22s ease, background 0.22s ease`,
      }}
    >
      {/* Icon badge */}
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${item.accent}14`,
        border: `1px solid ${item.accent}28`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: item.accent,
        flexShrink: 0,
        transition: 'transform 0.22s ease',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
      }}>
        {item.icon}
      </div>

      {/* Text */}
      <div>
        <p style={{
          margin: '0 0 6px',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: '0.95rem',
          letterSpacing: '-0.02em',
          color: 'var(--color-black)',
          lineHeight: 1.3,
        }}>
          {item.title}
        </p>
        <p style={{
          margin: 0,
          fontSize: '0.82rem',
          lineHeight: 1.65,
          color: 'var(--color-muted)',
        }}>
          {item.description}
        </p>
      </div>

      {/* Arrow */}
      <div style={{
        marginTop: 'auto',
        display: 'flex', alignItems: 'center', gap: 5,
        color: item.accent,
        fontSize: '0.75rem',
        fontWeight: 700,
        letterSpacing: '0.02em',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateX(0)' : 'translateX(-6px)',
        transition: 'opacity 0.2s ease, transform 0.2s ease',
      }}>
        Learn more
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </a>
  )
}

/* ─── Section ───────────────────────────────────────────────────────── */
export default function AcquisitionSection() {
  const [sectionRef, inView] = useInView(0.08)

  return (
    <>
      <style>{`
        @media (max-width: 1024px) {
          .acq-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .acq-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section
        id="acquisition"
        ref={sectionRef}
        style={{
          background: 'var(--color-white)',
          padding: '112px 0 120px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top border */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)',
        }} />

        {/* Subtle grid bg */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(216,213,204,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(216,213,204,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 50% at 50% 50%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 50%, black 20%, transparent 100%)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>

          {/* Header */}
          <div style={{
            maxWidth: 600, marginBottom: 72,
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(18px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <p className="text-label" style={{ marginBottom: 14 }}>Customer acquisition</p>
            <h2 style={{
              fontFamily: 'var(--font-sans)', fontWeight: 800,
              fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
              lineHeight: 1.07, letterSpacing: '-0.036em',
              color: 'var(--color-black)', margin: '0 0 16px',
            }}>
              Six ways to grow<br />your clinic.
            </h2>
            <p style={{
              color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.78,
              maxWidth: 480, margin: 0,
            }}>
              Reach more customers through proven acquisition channels designed to turn conversations into real business opportunities.
            </p>
          </div>

          {/* Cards */}
          <div
            className="acq-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
            }}
          >
            {ACQUISITION_ITEMS.map((item, i) => (
              <AcqCard key={item.id} item={item} index={i} inView={inView} />
            ))}
          </div>

          {/* Bottom CTA strip */}
          <div style={{
            marginTop: 56,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
            flexWrap: 'wrap',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.7s 0.5s ease',
          }}>
            <p style={{
              margin: 0, fontSize: '0.9rem', color: 'var(--color-muted)',
              lineHeight: 1.6, textAlign: 'center',
            }}>
              All six channels work together inside one product.
            </p>
            <a
              href="#trial"
              className="btn btn-primary"
              style={{ fontSize: '0.875rem', padding: '10px 24px' }}
            >
              Start free for 30 days
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
