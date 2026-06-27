import { useState, useEffect } from 'react'
import { getPartnerships, type Partnership } from '../utils/adminAuth'
import { IconDiscord } from '../components/icons'

function IconHandshake() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"/>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  )
}

function IconExternalLink() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  )
}

function PartnerCard({ p }: { p: Partnership }) {
  return (
    <div className="partner-card">
      <div className="partner-card-top">
        {p.logoUrl ? (
          <img src={p.logoUrl} alt={p.orgName} className="partner-logo" />
        ) : (
          <div className="partner-logo-placeholder">
            <span>{p.orgName.charAt(0)}</span>
          </div>
        )}
        <div className="partner-names">
          <h3 className="partner-org">{p.orgName}</h3>
          <span className="partner-tag">{p.partnerName}</span>
        </div>
      </div>
      {p.description && (
        <p className="partner-desc">{p.description}</p>
      )}
      {p.redirectUrl && (
        <a
          href={p.redirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost partner-btn"
        >
          Visit Partner <IconExternalLink />
        </a>
      )}
    </div>
  )
}

export default function Partnerships() {
  const [partners, setPartners] = useState<Partnership[]>([])

  useEffect(() => {
    setPartners(getPartnerships())
  }, [])

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="team-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container team-hero-inner">
          <span className="eyebrow">Partnerships</span>
          <h1 className="team-hero-title">Our Partners</h1>
          <p className="team-hero-sub">
            Organisations and communities we work alongside to build, grow,
            and support the developer ecosystem.
          </p>
        </div>
      </section>

      {/* ===== Partners Grid / Empty ===== */}
      <section className="section projects-section">
        <div className="container">
          {partners.length === 0 ? (
            <div className="projects-empty">
              <div className="projects-empty-icon">
                <IconHandshake />
              </div>
              <h2 className="projects-empty-title">No partners yet</h2>
              <p className="projects-empty-text">
                We're actively looking for organisations to collaborate with.
                Reach out in our Discord to start a conversation.
              </p>
              <a
                href="https://dsc.gg/synoraxdev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <IconDiscord />
                Join the Hub
              </a>
            </div>
          ) : (
            <div className="partner-grid">
              {partners.map((p) => (
                <PartnerCard key={p.id} p={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
