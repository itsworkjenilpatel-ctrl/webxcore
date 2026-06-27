import { useState, useId, type ComponentType, type ReactNode, type KeyboardEvent } from 'react'
import {
  IconShield,
  IconUsers,
  IconTool,
  IconDiscord,
  IconYoutube,
  IconLayers,
} from '../components/icons'

/* ── tiny chevron icon ── */
function IconChevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

/* ── Accordion item ── */
function AccordionItem({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
}: {
  title: string
  icon: ComponentType
  children: ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  const uid = useId()
  const headId = `acc-head-${uid}`
  const bodyId = `acc-body-${uid}`

  const toggle = () => setOpen((v) => !v)

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div className={`doc-accordion ${open ? 'doc-accordion-open' : ''}`}>
      <button
        id={headId}
        className="doc-accordion-head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <span className="doc-accordion-title">
          <span className="doc-accordion-icon"><Icon /></span>
          {title}
        </span>
        <IconChevron open={open} />
      </button>
      <div
        id={bodyId}
        role="region"
        aria-labelledby={headId}
        hidden={!open}
        className="doc-accordion-body"
      >
        {children}
      </div>
    </div>
  )
}

/* ── Rule item ── */
function Rule({ num, title, desc }: { num: number; title: string; desc: string }) {
  return (
    <div className="doc-rule">
      <span className="doc-rule-num">{num}</span>
      <div>
        <strong className="doc-rule-title">{title}</strong>
        <p className="doc-rule-desc">{desc}</p>
      </div>
    </div>
  )
}

/* ── Step item ── */
function Step({ num, text }: { num: number; text: string }) {
  return (
    <div className="doc-step">
      <span className="doc-step-num">{num}</span>
      <span className="doc-step-text">{text}</span>
    </div>
  )
}

export default function Documents() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="team-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container team-hero-inner">
          <span className="eyebrow">Documents</span>
          <h1 className="team-hero-title">Policies & Guidelines</h1>
          <p className="team-hero-sub">
            Everything you need to know about Synora 乂 Development's rules,
            community standards, and service policies.
          </p>
        </div>
      </section>

      {/* ===== Accordion sections ===== */}
      <section className="section doc-section">
        <div className="container doc-container">

          {/* ─── 1. Synora Conducted Policies ─── */}
          <AccordionItem title="Synora Conducted Policies" icon={IconShield} defaultOpen>

            {/* Basic Information */}
            <div className="doc-block">
              <h3 className="doc-block-title">Basic Information</h3>
              <p className="doc-block-text">
                Synora 乂 Development provides free premium Discord bot source codes,
                panel themes, and web tools to the community. Access to our resources
                is gated behind a simple verification step to keep the Hub authentic
                and spam-free. Read below to learn how to unlock full access.
              </p>
            </div>

            {/* How to get access */}
            <div className="doc-block">
              <h3 className="doc-block-title">How to Get Access</h3>
              <p className="doc-block-text" style={{ marginBottom: '20px' }}>
                Follow these steps to unlock the free resources in our Discord server:
              </p>
              <div className="doc-steps">
                <Step num={1} text="Visit our official YouTube channel and subscribe." />
                <Step num={2} text="Take a clear screenshot showing your subscribed state." />
                <Step num={3} text="Join our Discord server via the button below." />
                <Step num={4} text='Go to the "Get Access" channel inside the server.' />
                <Step num={5} text="Send your screenshot in that channel." />
                <Step num={6} text="A staff member will review and approve — you'll get unlocked access once approved." />
              </div>
              <div className="doc-btn-row">
                <a
                  href="https://youtube.com/@synoraxdevelopment?si=mXuTFAtQ9ImUB1X0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <IconYoutube />
                  Subscribe on YouTube
                </a>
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
            </div>

            {/* Store / Boost Policies */}
            <div className="doc-block">
              <h3 className="doc-block-title">Store &amp; Booster Policies</h3>
              <p className="doc-block-text" style={{ marginBottom: '16px' }}>
                Exclusive perks are available for members who boost our server.
                By claiming any booster benefit, you agree to the following:
              </p>

              <p className="doc-label">Booster Perks</p>
              <ul className="doc-list">
                <li><strong>Custom Booster Role</strong> — Stand out with a unique role that highlights your support.</li>
                <li><strong>Priority Support</strong> — Receive quicker responses from our staff team.</li>
                <li><strong>Sneak Peeks</strong> — Get exclusive previews of upcoming bot source codes.</li>
                <li><strong>Early Access</strong> — Access bot source codes one week before public release.</li>
                <li><strong>Premium Access</strong> — Unlock premium bot codes in exclusive channels.</li>
              </ul>

              <p className="doc-label" style={{ marginTop: '20px' }}>Booster Rules</p>
              <ul className="doc-list">
                <li><strong>Boost Commitment</strong> — Removing your boost after receiving access will result in a permanent ban.</li>
                <li><strong>Transfer Policy</strong> — You may transfer your boost to another server after 3–4 weeks.</li>
              </ul>

              <div className="doc-notice">
                Thank you for boosting our server and supporting our community!
                Questions? Please contact staff directly for assistance.
              </div>
            </div>
          </AccordionItem>

          {/* ─── 2. Community Policies ─── */}
          <AccordionItem title="Community Policies" icon={IconUsers}>
            <div className="doc-block">
              <p className="doc-block-text" style={{ marginBottom: '24px' }}>
                Please follow these rules to maintain a professional and safe
                development community. Breaking these rules may result in warnings,
                timeouts, or bans. Need help? Please open a ticket or contact staff directly.
              </p>
              <div className="doc-rules">
                <Rule num={1} title="Be Respectful" desc="Treat all members with courtesy and professionalism." />
                <Rule num={2} title="Constructive Feedback Only" desc="Give helpful, respectful criticism on projects." />
                <Rule num={3} title="No NSFW or Offensive Content" desc="Keep the community safe and welcoming." />
                <Rule num={4} title="No Spam or Flooding" desc="Avoid unnecessary messages, pings, or repeated content." />
                <Rule num={5} title="Use Channels Appropriately" desc="Post in the correct categories for development, support, or general chat." />
                <Rule num={6} title="No Unauthorized Advertising" desc="Self-promotion or advertising requires staff approval." />
                <Rule num={7} title="Respect Staff and Their Decisions" desc="Follow guidance given by moderators and admins." />
                <Rule num={8} title="Protect Privacy" desc="Do not share private information, code, or content without consent." />
                <Rule num={9} title="Keep Usernames and Avatars Appropriate" desc="Avoid impersonation or offensive display names and profile pictures." />
                <Rule num={10} title="No Self-Bots" desc="Using self-bots violates Discord's ToS and will result in server suspension for anyone found to be using them." />
                <Rule num={11} title="Act Literate — Check First" desc="Always read the basics channel before creating a post or ticket. If the fix isn't mentioned there, scroll through the coding help channel, as your issue might have already been resolved." />
                <Rule num={12} title="Follow Discord's ToS & Guidelines" desc="Breaking Discord rules will result in immediate action." />
              </div>

              <div className="doc-notice" style={{ marginTop: '24px' }}>
                Synora 乂 Development fully follows{' '}
                <a
                  href="https://discord.com/guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-link"
                >
                  Discord's Community Guidelines
                </a>{' '}
                and{' '}
                <a
                  href="https://discord.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-link"
                >
                  Terms of Service
                </a>
                . All members are expected to abide by these in addition to our own rules.
              </div>
            </div>
          </AccordionItem>

          {/* ─── 3. Service Policy ─── */}
          <AccordionItem title="Service Policy" icon={IconTool}>
            <div className="doc-block">
              <p className="doc-block-text" style={{ marginBottom: '24px' }}>
                Welcome to the Synora Shop! Please follow these rules to ensure a
                smooth and safe experience for everyone. Failure to follow these rules
                may result in warnings, removal of roles, or a permanent ban from the shop.
              </p>
              <div className="doc-rules">
                <Rule num={1} title="No Purchases in DMs" desc="All purchases must be made through a ticket. If you buy through direct messages and get scammed, we are not responsible under any circumstances." />
                <Rule num={2} title="Mandatory Vouching" desc="After completing a purchase, you must leave a vouch in the feedbacks channel. This helps build trust and credibility in our community." />
                <Rule num={3} title="Claim Your Buyer Role" desc="If you do not receive the buyer role after your purchase, please contact a staff member to have it assigned." />
                <Rule num={4} title="No Chargebacks or Refunds" desc="All sales are final. Refunds or chargebacks are not allowed. Any attempt to charge back will result in a permanent ban." />
                <Rule num={5} title="Respect Staff and Sellers" desc="Always follow staff instructions and treat sellers respectfully. Disrespect may lead to a warning or ban." />
                <Rule num={6} title="No Unauthorized Reselling" desc="You are not permitted to resell or distribute purchased items without prior staff approval. Violations will result in a permanent ban." />
                <Rule num={7} title="Keep Proof of Purchase" desc="Always save receipts or screenshots of your transactions in case of disputes." />
              </div>
            </div>
          </AccordionItem>

        </div>
      </section>

      {/* ===== Bottom CTA ===== */}
      <section className="section team-note">
        <div className="container team-note-inner">
          <IconLayers />
          <p>
            These policies are maintained by the Synora 乂 Development team and may
            be updated at any time. For questions, open a ticket in our{' '}
            <a
              href="https://dsc.gg/synoraxdev"
              target="_blank"
              rel="noopener noreferrer"
              className="doc-link"
            >
              Discord server
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
