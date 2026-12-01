import Link from 'next/link'

const features = [
  {
    title: 'Bought and want, together',
    body: 'Log what you already purchased and what you’re still eyeing — one list for you, or you and a partner.',
  },
  {
    title: 'Photos beat spreadsheets',
    body: 'Attach receipt and product shots so you remember the real thing, not a row of cells you’ll never open again.',
  },
  {
    title: 'Personal, not a shop tool',
    body: 'Built for household purchase control — not inventory, sellers, or store ops.',
  },
] as const

export function LandingPage() {
  return (
    <div className="landing">
      <section className="landing-hero" aria-label="Purchase tracker">
        <div className="landing-hero-visual" aria-hidden="true">
          <div className="landing-visual-plane">
            <div className="landing-shot">
              <img src="/landing-hero.jpg" alt="" />
            </div>
          </div>
          <div className="landing-hero-scrim" />
        </div>

        <header className="landing-top">
          <span className="landing-brand-mark">Purchase tracker</span>
          <nav className="landing-nav" aria-label="Account">
            <Link href="/login" className="landing-nav-link">
              Log in
            </Link>
            <Link href="/signup" className="landing-nav-cta">
              Start free
            </Link>
          </nav>
        </header>

        <div className="landing-hero-copy">
          <p className="landing-brand">Purchase tracker</p>
          <h1 className="landing-headline">
            What you bought. What you want. With the photos that prove it.
          </h1>
          <p className="landing-support">
            For individuals and couples: track buys and wants with receipt and
            product photos — not another spreadsheet.
          </p>
          <div className="landing-cta-group">
            <Link href="/signup" className="landing-cta-primary">
              Start free
            </Link>
            <Link href="/login" className="landing-cta-secondary">
              Log in
            </Link>
          </div>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="why-heading">
        <h2 id="why-heading" className="landing-section-title">
          Built around real purchases
        </h2>
        <p className="landing-section-lead">
          One quiet job: help you remember what came home and what still
          matters on your list.
        </p>
        <ul className="landing-feature-list">
          {features.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="landing-close" aria-labelledby="close-heading">
        <h2 id="close-heading">Ready when the next package lands</h2>
        <p>
          Free to start. Bring your buys, your wants, and the photos that make
          them stick.
        </p>
        <div className="landing-cta-group">
          <Link href="/signup" className="landing-cta-primary">
            Create your account
          </Link>
          <Link href="/pricing" className="landing-cta-secondary dark">
            See pricing
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <span>Purchase tracker</span>
        <div className="landing-footer-links">
          <Link href="/login">Log in</Link>
          <Link href="/signup">Sign up</Link>
          <Link href="/pricing">Pricing</Link>
        </div>
      </footer>
    </div>
  )
}
