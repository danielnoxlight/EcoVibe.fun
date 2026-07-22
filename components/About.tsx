export default function About() {
  return (
    <section
      id="about"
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
            marginBottom: '1.5rem',
            display: 'inline-block',
          }}
        >
          About EcoVibe
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* Left text block */}
          <div>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                color: '#242e22',
                marginBottom: '1rem',
              }}
            >
              <strong>EcoVibe</strong> is a fan club born out of a simple belief:{' '}
              everyday products can be kind to the planet. We are a community of
              enthusiasts, makers, and dreamers based across <strong>Europe</strong> who create,
              test, and share eco-friendly products.
            </p>
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                color: '#242e22',
              }}
            >
              From organic home goods to natural cosmetics and sustainable packaging solutions —
              every item in our catalogue is crafted with care for the environment. No greenwashing.
              Just genuine green.
            </p>
          </div>

          {/* Right — "infobox" styled like an old Wikipedia sidebar */}
          <aside
            className="ec-box"
            style={{
              borderLeft: '4px solid #3d6b3a',
              backgroundColor: '#e0ead8',
              fontFamily: 'Georgia, serif',
              fontSize: '0.95rem',
              lineHeight: 1.7,
            }}
          >
            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#3d6b3a', fontSize: '1rem' }}>
              Quick Facts
            </p>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {[
                  ['Founded', '2018, Europe'],
                  ['Type', 'Fan Club & Community'],
                  ['Focus', 'Eco Products'],
                  ['Members', '1,200+'],
                  ['Countries', '12 European nations'],
                  ['Mission', 'Green living for all'],
                ].map(([label, value]) => (
                  <tr key={label} style={{ borderBottom: '1px solid #bdd4aa' }}>
                    <td
                      style={{
                        padding: '0.35rem 0.5rem 0.35rem 0',
                        fontWeight: 'bold',
                        color: '#556650',
                        width: '45%',
                        verticalAlign: 'top',
                      }}
                    >
                      {label}
                    </td>
                    <td style={{ padding: '0.35rem 0', color: '#242e22' }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </div>
      </div>
    </section>
  )
}
