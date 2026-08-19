import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const navLinks = [
    { label: 'Features',     href: '#features'    },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Clinics',      href: '#clinics'      },
    { label: 'FAQ',          href: '#faq'          },
  ]

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        /* Always dark — no transparency flip */
        background: 'var(--color-black)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.28)' : '0 1px 8px rgba(0,0,0,0.18)',
        transition: 'box-shadow 0.3s ease',
      }}>
        <div className="container">
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '68px',
          }}>

            {/* ── Logo ── */}
            <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="9" fill="rgba(201,169,97,0.15)"/>
                <path d="M9 10h14v2H9zM9 15h10v2H9zM9 20h7v2H9z" fill="rgba(255,255,255,0.9)"/>
                <circle cx="23" cy="21" r="4.5" fill="var(--color-gold)"/>
                <path d="M21.5 21h3M23 19.5v3" stroke="var(--color-black)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: '1.1rem',
                letterSpacing: '-0.03em',
                color: 'var(--color-white)',
              }}>
                Front<span style={{ color: 'var(--color-gold)' }}>Desk</span>
              </span>
            </a>

            {/* ── Desktop links ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-nav">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  color: 'rgba(251,250,246,0.6)',
                  textDecoration: 'none',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  transition: 'color 0.2s, background 0.2s',
                }}
                  onMouseEnter={e => { e.target.style.color = 'var(--color-white)'; e.target.style.background = 'rgba(255,255,255,0.07)'; }}
                  onMouseLeave={e => { e.target.style.color = 'rgba(251,250,246,0.6)'; e.target.style.background = 'transparent'; }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* ── Desktop CTAs ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="desktop-nav">
              <a href="#trial" style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                fontSize: '0.875rem',
                color: 'rgba(251,250,246,0.55)',
                textDecoration: 'none',
                padding: '8px 18px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-white)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(251,250,246,0.55)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'transparent'; }}
              >
                Sign in
              </a>
              <a href="#trial" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '9px 22px', borderRadius: '9px' }}>
                Start free trial
              </a>
            </div>

            {/* ── Mobile hamburger ── */}
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '8px', borderRadius: '8px', display: 'none',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                {mobileOpen ? (
                  <>
                    <line x1="4" y1="4" x2="18" y2="18" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="18" y1="4" x2="4" y2="18" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round"/>
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="19" y2="6" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="3" y1="11" x2="19" y2="11" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="3" y1="16" x2="19" y2="16" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round"/>
                  </>
                )}
              </svg>
            </button>
          </nav>
        </div>

        {/* ── Mobile menu ── */}
        {mobileOpen && (
          <div style={{
            background: 'var(--color-black)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            padding: '16px 24px 28px',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navLinks.map(link => (
                <a key={link.href} href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontWeight: 500, fontSize: '1rem',
                    color: 'rgba(251,250,246,0.7)',
                    textDecoration: 'none',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.06)'; e.target.style.color = 'var(--color-white)'; }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'rgba(251,250,246,0.7)'; }}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#trial" className="btn btn-ghost btn-lg" style={{ width: '100%', color: 'var(--color-white)', borderColor: 'rgba(255,255,255,0.15)' }} onClick={() => setMobileOpen(false)}>
                  Sign in
                </a>
                <a href="#trial" className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setMobileOpen(false)}>
                  Start free trial
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
