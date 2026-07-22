'use client'

import Image from 'next/image'
import { useState } from 'react'
import LegalModal from './LegalModal'

type LegalDoc = 'privacy' | 'terms' | null

export default function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null)

  return (
    <>
      <footer
        style={{
          backgroundColor: '#1e2e1c',
          color: '#bdd4aa',
          padding: '2.5rem 1rem',
          fontFamily: 'Georgia, serif',
          fontSize: '0.9rem',
          lineHeight: 1.7,
        }}
      >
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
          }}
        >
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none',
              }}
            >
              <Image
                src="/images/ecovibe-logo.png"
                alt="EcoVibe"
                width={36}
                height={36}
                style={{ objectFit: 'contain' }}
              />
              <span
                style={{
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  color: '#5a9e47',
                }}
              >
                ecovibe<span style={{ color: '#bdd4aa' }}>.fun</span>
              </span>
            </a>
            <p style={{ color: '#7a9e72', fontSize: '0.85rem' }}>
              Eco Products Fan Club<br />
              Made with love in Europe
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <p style={{ fontWeight: 'bold', color: '#f7f4ee', marginBottom: '0.5rem' }}>
              Navigation
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {[
                ['#about', 'About'],
                ['#products', 'Products'],
                ['#values', 'Values'],
                ['#join', 'Join Us'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    style={{ color: '#bdd4aa', textDecoration: 'underline' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact — no email shown */}
          <div>
            <p style={{ fontWeight: 'bold', color: '#f7f4ee', marginBottom: '0.5rem' }}>
              Contact
            </p>
            <p style={{ color: '#7a9e72', fontSize: '0.85rem' }}>
              Questions or partnership inquiries?<br />
              Use the form on this page or reach us via social channels.
            </p>
            <p style={{ marginTop: '0.75rem', color: '#7a9e72', fontSize: '0.85rem' }}>
              Based in Europe<br />
              Operating since 2018
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            maxWidth: '960px',
            margin: '2rem auto 0',
            paddingTop: '1rem',
            borderTop: '1px solid #3d6b3a',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.5rem',
            fontSize: '0.8rem',
            color: '#556650',
          }}
        >
          <span>&copy; {new Date().getFullYear()} EcoVibe. All rights reserved.</span>
          <span>
            <button
              onClick={() => setOpenDoc('privacy')}
              style={{
                background: 'none',
                border: 'none',
                color: '#556650',
                fontFamily: 'Georgia, serif',
                fontSize: '0.8rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: 0,
                marginRight: '1rem',
              }}
            >
              Privacy
            </button>
            <button
              onClick={() => setOpenDoc('terms')}
              style={{
                background: 'none',
                border: 'none',
                color: '#556650',
                fontFamily: 'Georgia, serif',
                fontSize: '0.8rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: 0,
              }}
            >
              Terms
            </button>
          </span>
        </div>
      </footer>

      {/* Legal modals */}
      {openDoc && (
        <LegalModal doc={openDoc} onClose={() => setOpenDoc(null)} />
      )}
    </>
  )
}
