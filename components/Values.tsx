const values = [
  {
    number: '01',
    title: 'Transparency',
    text: 'We openly share every ingredient, source, and process. No hidden chemicals, no vague labels.',
  },
  {
    number: '02',
    title: 'Local First',
    text: 'Whenever possible we source from European producers, reducing transport emissions and supporting local economies.',
  },
  {
    number: '03',
    title: 'Zero Compromise',
    text: 'Eco-friendly must also mean high quality. We never sacrifice performance for the planet label.',
  },
  {
    number: '04',
    title: 'Community Driven',
    text: 'Our members vote, test, and review every product. Real feedback shapes what we create next.',
  },
]

export default function Values() {
  return (
    <section
      id="values"
      style={{
        backgroundColor: '#f7f4ee',
        padding: '3rem 1rem',
        borderBottom: '2px solid #bdd4aa',
      }}
    >
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
            color: '#3d6b3a',
            borderBottom: '2px solid #3d6b3a',
            paddingBottom: '0.4rem',
            marginBottom: '2rem',
            display: 'inline-block',
          }}
        >
          Our Values
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {values.map((v) => (
            <div
              key={v.number}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                paddingTop: '0.75rem',
                borderTop: '3px solid #3d6b3a',
              }}
            >
              <span
                style={{
                  fontFamily: '"Courier New", monospace',
                  fontSize: '0.8rem',
                  color: '#5a9e47',
                  letterSpacing: '0.1em',
                  fontWeight: 'bold',
                }}
              >
                {v.number}
              </span>
              <h3
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  color: '#242e22',
                }}
              >
                {v.title}
              </h3>
              <p
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '0.93rem',
                  color: '#556650',
                  lineHeight: 1.65,
                }}
              >
                {v.text}
              </p>
            </div>
          ))}
        </div>

        {/* Quote block */}
        <blockquote
          style={{
            marginTop: '2.5rem',
            borderLeft: '5px solid #3d6b3a',
            paddingLeft: '1.25rem',
            fontFamily: 'Georgia, serif',
            fontSize: '1.1rem',
            fontStyle: 'italic',
            color: '#3d6b3a',
            lineHeight: 1.7,
          }}
        >
          &ldquo;The Earth does not belong to us — we belong to the Earth. Let&apos;s act like
          it.&rdquo;
          <footer
            style={{
              fontStyle: 'normal',
              fontSize: '0.85rem',
              color: '#556650',
              marginTop: '0.5rem',
            }}
          >
            — EcoVibe Community Manifesto
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
