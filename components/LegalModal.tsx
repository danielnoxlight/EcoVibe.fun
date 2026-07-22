'use client'

import { useEffect } from 'react'

type Doc = 'privacy' | 'terms'

interface LegalModalProps {
  doc: Doc
  onClose: () => void
}

const PRIVACY = {
  title: 'Privacy Policy',
  lastUpdated: 'July 2024',
  content: [
    {
      heading: '1. Who we are',
      body: 'EcoVibe Fan Club ("we", "us") is a community organisation based in Europe dedicated to promoting eco-friendly products and sustainable living. Our website is ecovibe.fun.',
    },
    {
      heading: '2. What data we collect',
      body: 'When you join via our membership form we collect your name, email address, country of residence, and your stated interests. We do not collect payment information, passport numbers, or any sensitive personal data.',
    },
    {
      heading: '3. How we use your data',
      body: 'We use the information you provide solely to send you our newsletter, product updates, event invitations, and early-access offers that are relevant to EcoVibe. We will never use your data for unrelated commercial purposes.',
    },
    {
      heading: '4. Data sharing',
      body: 'We do not sell, rent, or trade your personal data to third parties. We use Tally.so to process membership forms (see tally.so/privacy) and Mailchimp to send emails. Both processors are GDPR-compliant.',
    },
    {
      heading: '5. Data retention',
      body: 'We keep your data for as long as you remain a member. If you unsubscribe or request deletion, we will remove your personal data from our systems within 30 days.',
    },
    {
      heading: '6. Your rights (GDPR)',
      body: 'If you are in the European Economic Area you have the right to access, correct, delete, or restrict processing of your personal data. You may also object to processing or request portability. To exercise these rights, email hello@ecovibe.fun.',
    },
    {
      heading: '7. Cookies',
      body: 'We use only essential session cookies required for the website to function. We do not use advertising or tracking cookies without your explicit consent.',
    },
    {
      heading: '8. Contact',
      body: 'For any privacy-related questions please write to hello@ecovibe.fun. We aim to respond within 5 working days.',
    },
  ],
}

const TERMS = {
  title: 'Terms & Conditions',
  lastUpdated: 'July 2024',
  content: [
    {
      heading: '1. About EcoVibe Fan Club',
      body: 'EcoVibe Fan Club is a free, community-run fan club. Membership is open to anyone who shares our commitment to eco-friendly living in Europe. Membership is free and carries no financial obligation.',
    },
    {
      heading: '2. Membership',
      body: 'By joining via our form you agree to receive our newsletter and updates. You may unsubscribe at any time using the link in any email we send you. Membership does not confer any ownership, voting rights, or financial interest in any entity.',
    },
    {
      heading: '3. Code of conduct',
      body: 'Members of our community are expected to treat others with respect. Harassment, hate speech, spam, or misinformation will not be tolerated. We reserve the right to remove any member who violates these standards.',
    },
    {
      heading: '4. Intellectual property',
      body: 'All content on ecovibe.fun — including text, images, logos, and design — is the property of EcoVibe Fan Club or its content partners. You may share our content for non-commercial purposes provided you credit EcoVibe and link back to the source.',
    },
    {
      heading: '5. Disclaimer',
      body: 'The information on ecovibe.fun is provided for general informational purposes only. We make no warranties regarding the accuracy or completeness of product information. Product availability and prices are subject to change without notice.',
    },
    {
      heading: '6. External links',
      body: 'Our website may link to third-party websites. We are not responsible for the content, privacy practices, or reliability of those sites. Visiting external links is at your own risk.',
    },
    {
      heading: '7. Changes to these terms',
      body: 'We may update these terms from time to time. Continued use of the site or continued membership after changes are published constitutes your acceptance of the revised terms.',
    },
    {
      heading: '8. Governing law',
      body: 'These terms are governed by the laws of the European Union and applicable national law. Any disputes shall be resolved in the courts of the country where EcoVibe Fan Club is registered.',
    },
    {
      heading: '9. Contact',
      body: 'For any questions about these terms please email hello@ecovibe.fun.',
    },
  ],
}

export default function LegalModal({ doc, onClose }: LegalModalProps) {
  const data = doc === 'privacy' ? PRIVACY : TERMS

  // Close on Escape key
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    // Prevent body scroll while open
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    /* Overlay */
    <div
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(20, 30, 20, 0.72)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '2rem 1rem',
        overflowY: 'auto',
      }}
    >
      {/* Panel — stop click propagation so it doesn't close */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#f7f4ee',
          border: '2px solid #3d6b3a',
          boxShadow: '6px 6px 0 #2b4d28',
          maxWidth: '640px',
          width: '100%',
          padding: '2rem',
          position: 'relative',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Close button — top right */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: '2px solid #3d6b3a',
            color: '#3d6b3a',
            fontFamily: '"Courier New", monospace',
            fontSize: '1rem',
            padding: '0.2rem 0.6rem',
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          &#x2715;
        </button>

        {/* Header */}
        <p
          style={{
            fontFamily: '"Courier New", monospace',
            fontSize: '0.75rem',
            color: '#556650',
            letterSpacing: '0.08em',
            marginBottom: '0.4rem',
            textTransform: 'uppercase',
          }}
        >
          ecovibe.fun &mdash; Legal
        </p>
        <h2
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.6rem',
            color: '#242e22',
            marginBottom: '0.25rem',
          }}
        >
          {data.title}
        </h2>
        <p
          style={{
            fontFamily: '"Courier New", monospace',
            fontSize: '0.78rem',
            color: '#7a9e72',
            marginBottom: '1.75rem',
          }}
        >
          Last updated: {data.lastUpdated}
        </p>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '2px solid #bdd4aa', marginBottom: '1.75rem' }} />

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {data.content.map((section) => (
            <div key={section.heading}>
              <h3
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  color: '#3d6b3a',
                  marginBottom: '0.35rem',
                }}
              >
                {section.heading}
              </h3>
              <p
                style={{
                  fontSize: '0.93rem',
                  color: '#333',
                  lineHeight: 1.7,
                }}
              >
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {/* Footer of modal */}
        <div
          style={{
            marginTop: '2rem',
            paddingTop: '1rem',
            borderTop: '1px solid #bdd4aa',
            fontFamily: '"Courier New", monospace',
            fontSize: '0.78rem',
            color: '#7a9e72',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <span>hello@ecovibe.fun</span>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#3d6b3a',
              fontFamily: '"Courier New", monospace',
              fontSize: '0.78rem',
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: 0,
            }}
          >
            Close document
          </button>
        </div>
      </div>
    </div>
  )
}
