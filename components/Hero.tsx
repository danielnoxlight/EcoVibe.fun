import Image from 'next/image'

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: '#3d6b3a',
        color: '#f7f4ee',
        padding: '3.5rem 1rem 3rem',
        borderBottom: '4px solid #2b4d28',
      }}
    >
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          textAlign: 'center',
        }}
      >
        {/* Logo */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '50%',
            padding: '0.5rem',
            border: '3px solid #5a9e47',
            display: 'inline-flex',
          }}
        >
          <Image
            src="/images/ecovibe-logo.png"
            alt="EcoVibe logo"
            width={90}
            height={90}
            priority
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* Headline */}
        <div>
          <p
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '0.85rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#a8c99a',
              marginBottom: '0.5rem',
            }}
          >
            Welcome to
          </p>
          <h1
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(2rem, 6vw, 3.2rem)',
              fontWeight: 'bold',
              color: '#f7f4ee',
              lineHeight: 1.15,
              textWrap: 'balance',
            }}
          >
            EcoVibe<br />
            <span style={{ color: '#a8c99a', fontSize: '0.7em', fontWeight: 'normal' }}>
              Eco Products Fan Club
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(1rem, 3vw, 1.2rem)',
            color: '#cce0be',
            maxWidth: '560px',
            lineHeight: 1.6,
            textWrap: 'pretty',
          }}
        >
          Creating and sharing{' '}
          <strong style={{ color: '#ffffff' }}>sustainable eco products</strong>{' '}
          across Europe — for a greener tomorrow.
        </p>

        {/* CTA buttons — thumb-friendly on mobile */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            marginTop: '0.5rem',
          }}
        >
          <a
            href="#join"
            className="ec-btn"
            style={{ fontSize: '1.05rem', padding: '0.9rem 2.2rem' }}
          >
            Join the Club
          </a>
          <a
            href="#about"
            className="ec-btn ec-btn-outline"
            style={{ color: '#f7f4ee', borderColor: '#a8c99a', boxShadow: '3px 3px 0 #2b4d28' }}
          >
            Learn More
          </a>
        </div>

        {/* Simple divider decoration */}
        <div
          style={{
            marginTop: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#5a9e47',
            fontSize: '1.2rem',
          }}
          aria-hidden="true"
        >
          <span>🌿</span>
          <span style={{ borderTop: '1px dashed #5a9e47', width: '80px', display: 'inline-block' }} />
          <span>🌱</span>
          <span style={{ borderTop: '1px dashed #5a9e47', width: '80px', display: 'inline-block' }} />
          <span>🌿</span>
        </div>
      </div>
    </section>
  )
}
