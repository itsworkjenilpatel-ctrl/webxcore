import {
  IconCrown,
  IconShield,
  IconUsers,
  IconBot,
  IconLayers,
  IconDevServices,
  IconTool,
  IconTerminal,
} from '../components/icons'

const team = [
  {
    name: 'Yesh Patel',
    headline: 'Founder of Synora 乂 Development',
    icon: IconCrown,
    tags: [
      { label: 'Founder', icon: IconCrown },
      { label: 'Professional Developer', icon: IconTerminal },
      { label: 'Discord Bot Developer', icon: IconBot },
      { label: 'SellAuth Theme Development', icon: IconLayers },
    ],
  },
  {
    name: 'Pawan Kumar',
    headline: 'Founder of Synora 乂 Development',
    icon: IconCrown,
    tags: [
      { label: 'Founder', icon: IconCrown },
      { label: 'Professional Developer', icon: IconTerminal },
      { label: 'Discord Bot Developer', icon: IconBot },
      { label: 'Website Development', icon: IconDevServices },
      { label: 'Hosting Development', icon: IconLayers },
      { label: 'Minecraft Development', icon: IconTool },
    ],
  },
  {
    name: 'Sakshi Patel',
    headline: 'Sub-Founder of Synora 乂 Development',
    icon: IconShield,
    tags: [
      { label: 'Sub-Founder', icon: IconShield },
      { label: 'Professional Developer', icon: IconTerminal },
      { label: 'Web Development', icon: IconDevServices },
      { label: 'Web Designing', icon: IconLayers },
      { label: 'Logo & Banner Designer', icon: IconTool },
      { label: 'Theme Development', icon: IconBot },
    ],
  },
]

export default function OurTeam() {
  return (
    <>
      <section className="team-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container team-hero-inner">
          <span className="eyebrow">Our Team</span>
          <h1 className="team-hero-title">The people behind SynoraX</h1>
          <p className="team-hero-sub">
            The visionary developers and moderators engineering the next
            generation of high-quality digital resources for the SynoraX
            ecosystem.
          </p>
        </div>
      </section>

      <section className="section team-grid-section">
        <div className="container">
          <div className="team-grid">
            {team.map((m) => {
              const Icon = m.icon
              return (
                <div className="team-card" key={m.name}>
                  <div className="team-card-icon">
                    <Icon />
                  </div>
                  <h3 className="team-card-name">{m.name}</h3>
                  <p className="team-card-sub">{m.headline}</p>
                  <div className="team-card-tags">
                    {m.tags.map((t) => {
                      const TagIcon = t.icon
                      return (
                        <span className="team-tag" key={t.label}>
                          <TagIcon />
                          {t.label}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section team-note">
        <div className="container team-note-inner">
          <IconUsers />
          <p>
            SynoraX is run as a community-first project. Every resource in
            the library is reviewed and maintained directly by this team
            before it reaches the Hub.
          </p>
        </div>
      </section>
    </>
  )
}
