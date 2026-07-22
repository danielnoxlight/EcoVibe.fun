'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#about', label: 'About' },
    { href: '#products', label: 'Products' },
    { href: '#values', label: 'Values' },
    { href: '#join', label: 'Join Us' },
  ]

  return (
    <header
      style={{
        borderBottom: '2px solid #bdd4aa',
        backgroundColor: '#fdfcf8',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo + Name */}
        <a
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
          }}
        >
          <Image
            src="/images/ecovibe-logo.png"
            alt="EcoVibe logo"
            width={40}
            height={40}
            style={{ objectFit: 'contain' }}
          />
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 'bold',
              fontSize: '1.3rem',
              color: '#3d6b3a',
              letterSpacing: '0.02em',
            }}
          >
            ecovibe<span style={{ color: '#5a9e47' }}>.fun</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden sm:flex" style={{ gap: '1.5rem' }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '0.95rem',
                color: '#242e22',
                textDecoration: 'none',
                borderBottom: '1px dotted transparent',
                paddingBottom: '2px',
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor = '#3d6b3a')
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor = 'transparent')
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex sm:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{
            background: 'none',
            border: '2px solid #3d6b3a',
            padding: '0.3rem 0.5rem',
            cursor: 'pointer',
            fontFamily: 'monospace',
            fontSize: '1.1rem',
            color: '#3d6b3a',
            borderRadius: '2px',
          }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            borderTop: '1px solid #bdd4aa',
            backgroundColor: '#f7f4ee',
            padding: '1rem',
          }}
        >
          <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '1.05rem',
                    color: '#3d6b3a',
                    textDecoration: 'underline',
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
