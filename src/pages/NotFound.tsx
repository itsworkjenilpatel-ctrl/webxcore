import { NavLink, useLocation } from 'react-router-dom'
import { IconArrowRight, IconDiscord } from '../components/icons'

export default function NotFound() {
  const { pathname } = useLocation()

  return (
    <section className="notfound-section">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container notfound-inner">

        <div className="notfound-code mono">404</div>

        <div className="notfound-glow" aria-hidden="true" />

        <h1 className="notfound-title">Page not found</h1>
        <p className="notfound-sub">
          This URL doesn't exist or the page was moved. Check the address
          and try again, or head back home.
        </p>

        <div className="notfound-actions">
          <NavLink to="/" className="btn btn-primary">
            <IconArrowRight />
            Back to Home
          </NavLink>
          <a
            href="https://dsc.gg/synoraxdev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <IconDiscord />
            Need help?
          </a>
        </div>

        <div className="notfound-hint mono">
          <span className="notfound-hint-label">path </span>
          <span className="notfound-hint-path">{pathname}</span>
        </div>

      </div>
    </section>
  )
}
