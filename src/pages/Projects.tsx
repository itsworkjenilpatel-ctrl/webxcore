import { useState, useEffect } from 'react'
import { IconLayers, IconDiscord } from '../components/icons'
import { getProjects, type Project } from '../utils/adminAuth'

function IconExternalLink() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    setProjects(getProjects())
  }, [])

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="team-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container team-hero-inner">
          <span className="eyebrow">Our Projects</span>
          <h1 className="team-hero-title">What we've built</h1>
          <p className="team-hero-sub">
            Bots, panel themes, web tools, and developer utilities — crafted
            and maintained by the Synora 乂 Development team.
          </p>
        </div>
      </section>

      {/* ===== Projects Grid / Empty ===== */}
      <section className="section projects-section">
        <div className="container">
          {projects.length === 0 ? (
            <div className="projects-empty">
              <div className="projects-empty-icon">
                <IconLayers />
              </div>
              <h2 className="projects-empty-title">Projects coming soon</h2>
              <p className="projects-empty-text">
                We're currently working on some exciting projects. Stay tuned —
                they'll be listed here once ready. Join our Discord to get early
                updates and sneak peeks.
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
            <div className="projects-grid">
              {projects.map((p) => (
                <div key={p.id} className="project-card">
                  {p.imageUrl && (
                    <div className="project-card-img">
                      <img src={p.imageUrl} alt={p.title} />
                    </div>
                  )}
                  <div className="project-card-body">
                    <div className="project-card-meta">
                      <span className="project-card-category">{p.category}</span>
                    </div>
                    <h3 className="project-card-title">{p.title}</h3>
                    <p className="project-card-desc">{p.description}</p>
                    {p.buttonUrl && (
                      <a
                        href={p.buttonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost project-card-btn"
                      >
                        {p.buttonLabel || 'View Project'}
                        <IconExternalLink />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
