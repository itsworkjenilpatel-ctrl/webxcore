import { NavLink } from 'react-router-dom'
import TerminalFeed from '../components/TerminalFeed'
import {
  IconBot,
  IconTool,
  IconCustomBot,
  IconDevServices,
  IconSupport,
  IconDiscord,
  IconYoutube,
  IconArrowRight,
  IconShield,
  IconLayers,
} from '../components/icons'

const features = [
  {
    icon: IconBot,
    title: 'Free Premium Bot Sources',
    text: 'Full Discord.js codebases for moderation, tickets, and utility bots — production-ready, no paywall.',
  },
  {
    icon: IconTool,
    title: 'Free Premium Tool Sources',
    text: 'Dashboards, panel themes, and developer utilities you can fork, study, and ship straight away.',
  },
  {
    icon: IconCustomBot,
    title: 'Custom Bot Service',
    text: 'A bot built around your server, your rules, and your community — designed and shipped end to end.',
  },
  {
    icon: IconDevServices,
    title: 'Custom Development Services',
    text: 'Panel theming, web templates, and bespoke tooling for projects that need more than a template.',
  },
  {
    icon: IconSupport,
    title: 'Fast 24/7 Support',
    text: 'Real engineers in the Hub, around the clock — setup help, bug triage, and resource requests.',
  },
]

const stats = [
  { value: '24/7', label: 'Support coverage' },
  { value: '70%', label: 'Free resources' },
  { value: '30%', label: 'Paid services' },
]

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Synora 乂 Development</span>
            <h1 className="hero-title">
              Coding service for the
              <span className="hero-title-accent"> Discord</span> ecosystem.
            </h1>
            <p className="hero-sub">
              Access a high-performance library of free Discord bot codes and
              web templates. Empowering the community with premium resources,
              absolutely free.
            </p>
            <div className="hero-actions">
              <a
                href="https://dsc.gg/synoraxdev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <IconDiscord />
                Join the Hub
              </a>
              <a
                href="https://youtube.com/@synoraxdevelopment?si=mXuTFAtQ9ImUB1X0"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <IconYoutube />
                Watch tutorials
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <TerminalFeed />
          </div>
        </div>

        <div className="container">
          <div className="stat-row">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-value mono">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="section features">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Key Features</span>
            <h2 className="section-title">Everything the Hub gives you</h2>
            <p className="section-sub">
              Built for developers who need working code today, not a
              roadmap promise.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div
                  className={`feature-card ${i === 0 ? 'feature-card-wide' : ''}`}
                  key={f.title}
                >
                  <div className="feature-icon">
                    <Icon />
                  </div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-text">{f.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== Join the Hub ===== */}
      <section className="section join">
        <div className="container join-inner">
          <div className="join-icon">
            <IconLayers />
          </div>
          <h2 className="join-title">Join the Hub</h2>
          <p className="join-text">
            Connect with the SynoraX community. Get support, request custom
            resources, and collaborate on the next big thing.
          </p>
          <div className="join-actions">
            <a
              href="https://dsc.gg/synoraxdev"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary join-btn"
            >
              <IconDiscord />
              Discord Server
            </a>
            <a
              href="https://youtube.com/@synoraxdevelopment?si=mXuTFAtQ9ImUB1X0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-block join-btn"
            >
              <span className="btn-block-left">
                <IconYoutube />
                Watch Tutorials
              </span>
              <IconArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* ===== CTA to team ===== */}
      <section className="section team-teaser">
        <div className="container team-teaser-inner">
          <div className="team-teaser-icon">
            <IconShield />
          </div>
          <div>
            <h2 className="team-teaser-title">Built and maintained by a small, dedicated team</h2>
            <p className="team-teaser-text">
              Meet the people designing, moderating, and shipping the SynoraX ecosystem.
            </p>
          </div>
          <NavLink to="/our-team" className="btn btn-ghost team-teaser-btn">
            Our Team
            <IconArrowRight />
          </NavLink>
        </div>
      </section>
    </>
  )
}
