'use client'

import { useEffect, useRef, useState } from 'react'

export default function JoinSection() {
  const [submitted, setSubmitted] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== 'https://tally.so') return
      const data = event.data
      if (!data || typeof data !== 'object') return

      // Tally sends height updates — resize the iframe to remove scrollbar
      if (data.type === 'tally-height' && typeof data.height === 'number') {
        if (iframeRef.current) {
          iframeRef.current.style.height = data.height + 'px'
        }
      }

      if (data.type === 'tally-form-submitted') {
        setSubmitted(true)
        if (typeof window !== 'undefined' && (window as Window & { gtag?: Function }).gtag) {
          ;(window as Window & { gtag: Function }).gtag('event', 'join_form_submitted', {
            event_category: 'engagement',
            event_label: 'ecovibe_join',
          })
        }
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <section
      id="join"
      style={{
        backgroundColor: '#3d6b3a',
        padding: '3.5rem 1rem',
        borderBottom: '4px solid #2b4d28',
        color: '#f7f4ee',
      }}
    >
      <div
        style={{
          maxWidth: '640px',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          alignItems: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
            color: '#f7f4ee',
            lineHeight: 1.25,
            textWrap: 'balance',
          }}
        >
          Join the EcoVibe Family
        </h2>

        <p
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.05rem',
            color: '#cce0be',
            lineHeight: 1.65,
            maxWidth: '520px',
            textWrap: 'pretty',
          }}
        >
          Sign up to receive updates about new eco products, events in your European city,
          and exclusive member discounts. It&apos;s free, and you can unsubscribe anytime.
        </p>

        {!submitted ? (
          <div
            ref={wrapperRef}
            style={{
              width: '100%',
              maxWidth: '520px',
              /* clip the iframe so Tally's own scrollbar never shows */
              overflow: 'hidden',
              borderRadius: '2px',
            }}
          >
            <iframe
              ref={iframeRef}
              src="https://tally.so/embed/D4Eb2R?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              loading="lazy"
              width="100%"
              /* start at a tall value; tally-height messages will correct it */
              height="1000"
              title="EcoVibe membership form"
              frameBorder={0}
              scrolling="no"
              style={{
                border: 'none',
                display: 'block',
                /* slight negative margin trims Tally's inner whitespace */
                marginBottom: '-6px',
                overflow: 'hidden',
              }}
              allow="fullscreen"
            />
          </div>
        ) : (
          <div
            className="ec-box"
            style={{
              backgroundColor: '#e0ead8',
              borderLeft: '4px solid #5a9e47',
              color: '#242e22',
              textAlign: 'left',
              maxWidth: '480px',
              width: '100%',
              padding: '1.25rem',
            }}
          >
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.05rem',
                fontWeight: 'bold',
                color: '#3d6b3a',
              }}
            >
              Welcome to EcoVibe!
            </p>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '0.95rem',
                color: '#242e22',
                marginTop: '0.4rem',
                lineHeight: 1.65,
              }}
            >
              Thank you for joining. You&apos;ll receive a confirmation email shortly. Together we
              make Europe greener — one product at a time.
            </p>
          </div>
        )}

        {/* Member trust badges */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '0.5rem',
          }}
        >
          {['1,200+ members', '12 countries', 'Since 2018', '100% free'].map((badge) => (
            <span
              key={badge}
              style={{
                fontFamily: '"Courier New", monospace',
                fontSize: '0.82rem',
                color: '#a8c99a',
                border: '1px solid #5a9e47',
                padding: '0.25rem 0.75rem',
                letterSpacing: '0.05em',
              }}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
