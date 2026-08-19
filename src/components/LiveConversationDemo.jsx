import { useState, useEffect, useRef } from 'react'
import { demoConversations } from '../data/siteData'

export default function LiveConversationDemo() {
  const [activeTab, setActiveTab] = useState(0)
  const [visibleCount, setVisibleCount] = useState(0)
  const chatRef  = useRef(null)
  const timerRef = useRef(null)

  const conversation = demoConversations[activeTab]

  const restartAnimation = () => {
    setVisibleCount(0)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setVisibleCount(prev => {
        if (prev >= conversation.messages.length) {
          clearInterval(timerRef.current)
          return prev
        }
        return prev + 1
      })
    }, 900)
  }

  useEffect(() => {
    restartAnimation()
    return () => clearInterval(timerRef.current)
  }, [activeTab])

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [visibleCount])

  return (
    <section style={{
      background: 'var(--color-black)',
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle grid */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '44px 44px',
      }} />

      {/* Gold ambient glow — very restrained */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(201,169,97,0.07) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '80px', alignItems: 'center',
        }} className="demo-grid">

          {/* ── Left: copy ── */}
          <div>
            <p className="text-label" style={{ marginBottom: '12px' }}>Live conversation demo</p>
            <h2 className="display-lg" style={{ color: 'var(--color-white)', marginBottom: '20px' }}>
              Watch it work in real time
            </h2>
            <p style={{ color: 'rgba(251,250,246,0.55)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '36px' }}>
              Every reply uses your real clinic data — not generic templates. Prices, availability, services, branch details — all pulled from your content automatically.
            </p>

            {/* Clinic selector tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '36px' }}>
              {demoConversations.map((conv, i) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveTab(i)}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    textAlign: 'left',
                    background: activeTab === i ? 'rgba(201,169,97,0.12)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${activeTab === i ? 'rgba(201,169,97,0.35)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: '12px',
                    padding: '16px 20px',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '14px',
                    transition: 'all 0.2s ease',
                    color: activeTab === i ? 'var(--color-white)' : 'rgba(251,250,246,0.45)',
                  }}
                >
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: activeTab === i ? 'var(--color-gold)' : 'rgba(255,255,255,0.2)',
                    flexShrink: 0, transition: 'background 0.2s',
                  }} />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{conv.label}</span>
                  {activeTab === i && (
                    <span style={{
                      marginLeft: 'auto', fontSize: '0.7rem', fontWeight: 700,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      color: 'var(--color-gold)',
                    }}>Live</span>
                  )}
                </button>
              ))}
            </div>

            {/* Feature list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Replies in under 5 seconds',
                'Uses your exact pricing',
                'Handles appointment booking end-to-end',
                'Knows when to involve your team',
              ].map((feat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%',
                    background: 'rgba(201,169,97,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5.5l2 2 4-4" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span style={{ color: 'rgba(251,250,246,0.65)', fontSize: '0.9rem' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: phone mockup ── */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%', maxWidth: '340px',
              borderRadius: '24px', overflow: 'hidden',
              boxShadow: '0 40px 100px rgba(0,0,0,0.55), 0 8px 32px rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              {/* WhatsApp header — keep WhatsApp brand green */}
              <div style={{
                background: 'var(--color-dark)', padding: '14px 18px',
                display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                  <path d="M11 2C6.03 2 2 6.03 2 11c0 1.7.46 3.28 1.26 4.64L2 20l4.55-1.22A8.96 8.96 0 0011 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z" fill="var(--color-gold)"/>
                  <path d="M15.7 13.56c-.24-.12-1.4-.69-1.61-.77-.22-.08-.38-.12-.53.12-.16.24-.6.77-.74.92-.14.16-.27.18-.5.06a6.27 6.27 0 01-1.87-1.15 6.97 6.97 0 01-1.3-1.62c-.13-.24 0-.37.1-.49.1-.1.23-.27.35-.41.12-.14.16-.24.24-.4.08-.15.04-.29-.02-.41-.06-.12-.53-1.28-.73-1.75-.19-.46-.39-.4-.53-.4H8.1c-.15 0-.39.06-.6.29-.2.23-.77.75-.77 1.83 0 1.08.79 2.13.9 2.28.11.15 1.56 2.38 3.77 3.33 2.22.96 2.22.64 2.62.6.4-.04 1.3-.53 1.48-1.04.19-.5.19-.94.13-1.03-.06-.09-.22-.15-.46-.27z" fill="white"/>
                </svg>
                <div>
                  <p style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: '0.85rem' }}>{conversation.label}</p>
                  <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>Front Desk AI · online</p>
                </div>
              </div>

              {/* Chat thread */}
              <div ref={chatRef} style={{
                background: '#ece5dd', padding: '16px 12px', height: '360px',
                overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px',
              }}>
                <div style={{ textAlign: 'center', marginBottom: '4px' }}>
                  <span style={{ background: 'rgba(255,255,255,0.7)', fontSize: '0.68rem', padding: '3px 10px', borderRadius: '8px', color: '#666' }}>
                    Today
                  </span>
                </div>

                {conversation.messages.slice(0, visibleCount).map((msg, i) => (
                  <div key={`${activeTab}-${i}`} style={{
                    display: 'flex',
                    justifyContent: msg.from === 'patient' ? 'flex-end' : 'flex-start',
                    animation: 'demoPop 0.3s ease both',
                  }}>
                    <div style={{
                      maxWidth: '82%',
                      background: msg.from === 'patient' ? 'var(--color-gold-light)' : '#fff',
                      borderRadius: msg.from === 'patient' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                      padding: '9px 12px', fontSize: '0.82rem', lineHeight: 1.45,
                      color: '#1c1c1e', boxShadow: '0 1px 2px rgba(0,0,0,.1)',
                      /* Gold left border for AI messages — premium feel */
                      borderLeft: msg.from === 'bot' ? '3px solid #C9A961' : 'none',
                    }}>
                      {msg.from === 'bot' && (
                        <p style={{ margin: '0 0 3px', fontSize: '0.6rem', fontWeight: 700, color: '#9F7E32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                          Front Desk AI
                        </p>
                      )}
                      {msg.text}
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {visibleCount < conversation.messages.length && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div style={{
                      background: '#fff', borderRadius: '14px 14px 14px 4px',
                      padding: '12px 16px', display: 'flex', gap: '4px', alignItems: 'center',
                    }}>
                      {[0, 1, 2].map(i => (
                        <span key={i} style={{
                          width: '6px', height: '6px', borderRadius: '50%', background: '#aaa',
                          animation: `demoDot 1.2s ${i * 0.2}s infinite`, display: 'block',
                        }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Input bar */}
              <div style={{ background: '#f0f0f0', padding: '8px 12px', display: 'flex', gap: '8px' }}>
                <div style={{
                  flex: 1, background: '#fff', borderRadius: '20px',
                  padding: '8px 14px', fontSize: '0.8rem', color: '#bbb',
                }}>
                  Message...
                </div>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-gold)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <path d="M2 9h14M9 2l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes demoPop {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes demoDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        @media (max-width: 900px) {
          .demo-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}
