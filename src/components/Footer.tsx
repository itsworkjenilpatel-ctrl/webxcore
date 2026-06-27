import { NavLink } from 'react-router-dom'
import { IconDiscord, IconYoutube } from './icons'

const pages = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/documents', label: 'Documents' },
  { to: '/our-team', label: 'Our Team' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-mark">乂</span>
            <span className="brand-text">
              Synora 乂 <span className="brand-text-accent">𝙳evelopment</span>
            </span>
          </div>
          <p className="footer-tagline">
            A free, high-performance library of Discord bot source code and
            web templates — built with the community, for the community.
          </p>
        </div>

        <div className="footer-links">
          <span className="footer-heading mono">Pages</span>
          {pages.map((p) => (
            <NavLink
              key={p.to}
              to={p.to}
              end={p.to === '/'}
              className={({ isActive }) =>
                `footer-link ${isActive ? 'footer-link-active' : ''}`
              }
            >
              {p.label}
            </NavLink>
          ))}
        </div>

        <div className="footer-links">
          <span className="footer-heading mono">Connect</span>
          <a
            href="https://dsc.gg/synoraxdev"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <IconDiscord />
            Discord Server
          </a>
          <a
            href="https://youtube.com/@synoraxdevelopment?si=mXuTFAtQ9ImUB1X0"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <IconYoutube />
            YouTube Channel
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="mono">© {new Date().getFullYear()} Synora 乂 Development</span>
        <span className="mono footer-status">
          <span className="status-dot" /> All systems operational
        </span>
      </div>
    </footer>
  )
}
