import { useState } from 'react'
import { faqs } from '../data/siteData'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section-pad" style={{ background: 'var(--color-white)' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 2fr',
          gap: '80px', alignItems: 'start',
        }} className="faq-grid">

          {/* Left sticky */}
          <div style={{ position: 'sticky', top: '96px' }}>
            <p className="text-label" style={{ marginBottom: '12px' }}>FAQ</p>
            <h2 className="display-md" style={{ marginBottom: '16px' }}>
              Frequently asked questions
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '28px' }}>
              Everything you need to know about Front Desk. If you can't find your answer here, our team is happy to help.
            </p>
            <a href="mailto:hello@frontdesk.ai" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontWeight: 600, fontSize: '0.875rem',
              color: 'var(--color-gold-dark)', textDecoration: 'none',
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V4z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Contact support
            </a>
          </div>

          {/* Right accordion */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid var(--color-border)', overflow: 'hidden' }}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-controls={`faq-answer-${i}`}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    width: '100%', textAlign: 'left',
                    background: 'none', border: 'none',
                    padding: '22px 0', cursor: 'pointer',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', gap: '16px',
                  }}
                  aria-expanded={open === i}
                >
                  <span style={{
                    fontWeight: 600, fontSize: '0.95rem',
                    color: open === i ? 'var(--color-black)' : 'var(--color-text)',
                    lineHeight: 1.4, transition: 'color 0.2s',
                  }}>
                    {faq.q}
                  </span>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    border: '1.5px solid',
                    borderColor: open === i ? 'var(--color-gold)' : 'var(--color-border)',
                    background: open === i ? 'var(--color-gold)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, transition: 'all 0.2s ease',
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                      style={{
                        transform: open === i ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.25s ease',
                      }}
                    >
                      <path d="M2 4.5l4 4 4-4"
                        stroke={open === i ? 'var(--color-black)' : 'var(--color-muted)'}
                        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </button>

                <div id={`faq-answer-${i}`} style={{
                  overflow: 'hidden',
                  maxHeight: open === i ? '400px' : '0',
                  opacity: open === i ? 1 : 0,
                  transform: open === i ? 'translateY(0)' : 'translateY(-6px)',
                  transition: 'max-height 0.4s cubic-bezier(.22,1,.36,1), opacity 0.3s ease, transform 0.4s cubic-bezier(.22,1,.36,1)',
                }}>
                  <p style={{
                    color: 'var(--color-muted)', fontSize: '0.9rem',
                    lineHeight: 1.78, paddingBottom: '22px', margin: 0,
                  }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .faq-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .faq-grid > div:first-child { position: static !important; }
        }
      `}</style>
    </section>
  )
}
