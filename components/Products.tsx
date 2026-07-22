const products = [
  {
    icon: '🧴',
    title: 'Natural Cosmetics',
    desc: 'Skincare and body care made from organic European ingredients — no parabens, no synthetics.',
  },
  {
    icon: '🏠',
    title: 'Home & Living',
    desc: 'Biodegradable cleaning supplies and sustainable home goods that reduce your daily footprint.',
  },
  {
    icon: '🌾',
    title: 'Organic Food',
    desc: 'Locally sourced, certified organic foods and superfoods from European farms and forests.',
  },
  {
    icon: '👜',
    title: 'Sustainable Bags',
    desc: 'Reusable bags and packaging made from recycled materials — stylish and planet-friendly.',
  },
  {
    icon: '🌿',
    title: 'Herbal Teas',
    desc: 'Hand-picked herbal blends from European meadows, packed without plastic, brewed with love.',
  },
  {
    icon: '♻️',
    title: 'Zero-Waste Kits',
    desc: 'Starter kits to help beginners transition to a zero-waste lifestyle, step by step.',
  },
]

export default function Products() {
  return (
    <section
      id="products"
      style={{
        backgroundColor: '#e0ead8',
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
            marginBottom: '0.5rem',
            display: 'inline-block',
          }}
        >
          Our Products
        </h2>
        <p
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1rem',
            color: '#556650',
            marginBottom: '2rem',
            lineHeight: 1.6,
          }}
        >
          Everything we make or endorse follows one rule:{' '}
          <em>good for you, good for the Earth.</em>
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {products.map((p) => (
            <article
              key={p.title}
              className="ec-box"
              style={{
                borderLeft: '3px solid #5a9e47',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div style={{ fontSize: '2rem', lineHeight: 1 }}>{p.icon}</div>
              <h3
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '1.05rem',
                  fontWeight: 'bold',
                  color: '#3d6b3a',
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '0.92rem',
                  color: '#242e22',
                  lineHeight: 1.65,
                }}
              >
                {p.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
