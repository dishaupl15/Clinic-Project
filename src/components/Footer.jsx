export default function Footer() {
  const links = {
    Product:   ['Features', 'How it works', 'Pricing', 'Integrations', 'Changelog'],
    Company:   ['About', 'Blog', 'Careers', 'Press', 'Contact'],
    Resources: ['Documentation', 'Help Centre', 'Status', 'API Reference'],
    Legal:     ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  }

  return (
    <footer style={{
      background: 'var(--color-black)',
      padding: '72px 0 32px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div className="container">
        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr repeat(4, 1fr)',
          gap: '40px',
          marginBottom: '56px',
          paddingBottom: '56px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }} className="footer-grid">

          {/* Brand col */}
          <div>
            <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="9" fill="rgba(201,169,97,0.15)"/>
                <path d="M9 10h14v2H9zM9 15h10v2H9zM9 20h7v2H9z" fill="rgba(255,255,255,0.9)"/>
                <circle cx="23" cy="21" r="4.5" fill="var(--color-gold)"/>
                <path d="M21.5 21h3M23 19.5v3" stroke="var(--color-black)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{ color: 'var(--color-white)', fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.03em' }}>
                Front<span style={{ color: 'var(--color-gold)' }}>Desk</span>
              </span>
            </a>
            <p style={{
              fontSize: '0.875rem', lineHeight: 1.75, maxWidth: '240px',
              margin: '0 0 24px', color: 'rgba(251,250,246,0.45)',
            }}>
              AI-powered clinic communication. Handle patient enquiries automatically, across every channel.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'LinkedIn', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H7v-7h2v7zM8 8.7A1.3 1.3 0 116.7 7.4 1.3 1.3 0 018 8.7zM17 17h-2v-3.6c0-2.1-2.5-1.9-2.5 0V17h-2v-7h2v1c.9-1.6 4.5-1.7 4.5 1.6V17z"/></svg> },
                { label: 'Twitter',  icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label} style={{
                  width: 34, height: 34, borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(251,250,246,0.45)',
                  transition: 'background 0.2s, color 0.2s',
                  textDecoration: 'none',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,169,97,0.12)'; e.currentTarget.style.color = 'var(--color-gold)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(251,250,246,0.45)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p style={{
                fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(251,250,246,0.3)', marginBottom: '16px',
              }}>
                {category}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" style={{
                      color: 'rgba(251,250,246,0.5)',
                      textDecoration: 'none', fontSize: '0.875rem',
                      transition: 'color 0.2s',
                    }}
                      onMouseEnter={e => e.target.style.color = 'var(--color-white)'}
                      onMouseLeave={e => e.target.style.color = 'rgba(251,250,246,0.5)'}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(251,250,246,0.25)' }}>
            © {new Date().getFullYear()} FrontDesk Technologies. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {['WhatsApp', 'Messenger'].map(ch => (
              <span key={ch} style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '6px', padding: '4px 10px',
                fontSize: '0.75rem', color: 'rgba(251,250,246,0.35)',
              }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px)  { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
