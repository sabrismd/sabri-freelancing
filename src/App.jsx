import { useEffect, useRef, useState } from 'react'
import {
  about,
  contact,
  designLab,
  footer,
  navLinks,
  playground,
  playgroundIntro,
  processIntro,
  processSteps,
  services,
  servicesIntro,
  site,
  stats,
  testimonials,
  testimonialsIntro,
  work,
} from './content'

const iconPaths = {
  'arrow-up-right': <path d="M6 18 18 6M8 6h10v10" />,
  'arrow-down': <path d="M12 5v14M6 13l6 6 6-6" />,
  'arrow-up': <path d="M12 19V5M6 11l6-6 6 6" />,
  'arrow-right': <path d="M4 12h15M13 6l6 6-6 6" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  layout: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M3 9.5h18M9.5 21V9.5" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.4 12.2a1.5 1.5 0 0 0 1.5 1.3h8.3a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
      <path d="M9 15l-3-3c1.5-5 5-9 9-9 2 0 3 1 3 3 0 4-4 7.5-9 9Z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
      <path d="m19 15.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  link: (
    <>
      <path d="M10 13.5a4.5 4.5 0 0 0 6.36 0l3-3a4.5 4.5 0 0 0-6.36-6.36l-1.7 1.7" />
      <path d="M14 10.5a4.5 4.5 0 0 0-6.36 0l-3 3a4.5 4.5 0 0 0 6.36 6.36l1.7-1.7" />
    </>
  ),
  code: (
    <>
      <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
      <path d="M13 4.5 11 19.5" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.4" />
      <path d="M11 18.2h2" />
    </>
  ),
}

const serviceIcons = ['layout', 'cart', 'code', 'phone', 'search', 'rocket']

function Icon({ name, size = 16, className = '' }) {
  if (name === 'whatsapp') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={`icon ${className}`.trim()}
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`icon ${className}`.trim()}
    >
      {iconPaths[name] ?? iconPaths['arrow-right']}
    </svg>
  )
}

function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`.trim()}>
      Sabri<span className="wordmark-dot">.</span>dev
    </span>
  )
}

function WhatsAppButton({ children = 'WhatsApp', className = '', iconSize = 16 }) {
  return (
    <a
      className={`button ${className}`.trim()}
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" size={iconSize} />
      <span>{children}</span>
    </a>
  )
}

function SectionHead({ id, number, label, heading, intro }) {
  return (
    <header className="section-head" data-reveal>
      <span className="eyebrow-chip">
        <span className="eyebrow-number">{number}</span>
        {label}
      </span>
      <div className="section-head-row">
        <h2 className="section-heading" id={id}>
          {heading.lead}{' '}
          <span className="section-heading-accent">{heading.accent}</span>
        </h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
    </header>
  )
}

function LocalTime() {
  const formatTime = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: site.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase()

  const [time, setTime] = useState(formatTime)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  return <span>{time} IST</span>
}

function Header({ menuOpen, setMenuOpen, activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const menuButtonRef = useRef(null)
  const menuRef = useRef(null)
  const firstMenuLinkRef = useRef(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled((previous) => (previous ? y > 8 : y > 32))

      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(y / max, 1) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 961px)')
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    }

    return undefined
  }, [setMenuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => firstMenuLinkRef.current?.focus(), 180)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const menu = menuRef.current
      const menuButton = menuButtonRef.current
      if (!menu || !menuButton) return

      const focusables = [
        menuButton,
        ...Array.from(menu.querySelectorAll('a[href], button:not([disabled])')),
      ].filter((element) => element.offsetParent !== null)

      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      menuButtonRef.current?.focus()
    }
  }, [menuOpen, setMenuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={closeMenu}>
            <Wordmark />
            <span className="brand-location">{site.shortLocation}</span>
            <span className="sr-only">Back to top</span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                className="primary-nav-link"
                href={link.href}
                aria-current={activeSection === link.id ? 'location' : undefined}
                key={link.id}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <span className="availability">
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </span>
            <a
              className="header-cta"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <Icon name="whatsapp" size={14} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className={`menu-button ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
              ref={menuButtonRef}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <span className="scroll-progress" aria-hidden="true">
          <span ref={progressRef} />
        </span>
      </header>

      <div
        className={`site-menu ${menuOpen ? 'is-open' : ''}`}
        id="site-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        ref={menuRef}
      >
        <div className="container menu-inner">
          <div className="menu-main">
            <p className="menu-kicker">
              Menu <span aria-hidden="true">/</span> {site.shortLocation}
            </p>
            <nav className="menu-nav" aria-label="Mobile">
              {[...navLinks, { label: 'Contact', href: '#contact', id: 'contact' }].map(
                (link, index) => (
                  <a
                    href={link.href}
                    key={link.id}
                    onClick={closeMenu}
                    ref={index === 0 ? firstMenuLinkRef : undefined}
                  >
                    <span className="menu-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{link.label}</span>
                    <Icon name="arrow-up-right" size={24} />
                  </a>
                ),
              )}
            </nav>
          </div>

          <div className="menu-side">
            <p className="menu-side-label">Start a conversation</p>
            <a
              className="menu-phone"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              {site.phoneDisplay}
              <Icon name="arrow-up-right" size={18} />
            </a>
            <a className="menu-email" href={site.emailHref} onClick={closeMenu}>
              {site.email}
            </a>
            <div className="menu-meta">
              <p>{site.location}</p>
              <p>
                <LocalTime />
              </p>
              <p className="menu-availability">
                <span className="status-dot" aria-hidden="true" />
                {site.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function SitePreview({ project, eager = false }) {
  const [failed, setFailed] = useState(false)
  const src = project.image ? `${import.meta.env.BASE_URL}${project.image}` : ''

  return (
    <span className="site-preview">
      {!failed && src ? (
        <img
          className="site-preview-image"
          src={src}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : null}
      <span className="site-preview-fallback" aria-hidden="true">
        <span className="site-preview-mark">{project.mark}</span>
        <span className="site-preview-domain">{project.domain}</span>
      </span>
    </span>
  )
}

function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="portrait-card">
      <div className="portrait-frame">
        {!failed ? (
          <img
            className="portrait-image"
            src={`${import.meta.env.BASE_URL}${site.profileImage}`}
            alt={`${site.name}, ${site.role}, in Chennai`}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="portrait-fallback"
            role="img"
            aria-label="Monogram of Mohammed Sabri"
          >
            <span className="portrait-monogram">MS</span>
            <span className="portrait-caption">Mohammed Sabri S · Chennai</span>
          </div>
        )}
      </div>
      <span className="portrait-badge">
        <span className="status-dot" aria-hidden="true" />
        Available for work
      </span>
      <div className="portrait-foot">
        <span>Independent since 2021</span>
        <span>13.0827° N, 80.2707° E</span>
      </div>
    </div>
  )
}

function Hero() {
  const heroProject = work.projects[0]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {site.hero.eyebrow}
            <span className="hero-eyebrow-sep" aria-hidden="true">/</span>
            <span className="hero-eyebrow-muted">{site.shortLocation}</span>
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-line">
              <span>{site.hero.titleLead}</span>
            </span>
            <span className="hero-line">
              <span className="hero-title-accent">{site.hero.titleAccent}</span>
            </span>
          </h1>

          <p className="hero-lede">{site.tagline}</p>
          <p className="hero-note">{site.hero.note}</p>

          <div className="hero-actions">
            <a className="button button--dark" href="#work">
              See live work
              <Icon name="arrow-down" size={15} />
            </a>
            <WhatsAppButton className="button--ghost" iconSize={16}>
              WhatsApp me
            </WhatsAppButton>
          </div>

          <a className="hero-playground-link" href="#playground">
            <span className="hero-playground-icon" aria-hidden="true">
              <Icon name="sparkles" size={15} />
            </span>
            <span>Try the playground — build your own preview</span>
            <Icon name="arrow-right" size={14} />
          </a>

          <dl className="hero-stats">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dd>
                  {stat.value}
                  {stat.suffix ? <span className="stat-suffix">{stat.suffix}</span> : null}
                </dd>
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-proof" aria-hidden="true">
          <div className="hero-browser">
            <div className="hero-browser-bar">
              <span className="browser-dots">
                <span />
                <span />
                <span />
              </span>
              <span className="hero-browser-url">{heroProject.domain}</span>
              <span className="live-badge">
                <span className="live-dot" />
                Live
              </span>
            </div>
            <span className="hero-browser-shot">
              <SitePreview project={heroProject} eager />
            </span>
            <div className="hero-browser-foot">
              <span>Selected launch</span>
              <span>Built &amp; shipped</span>
            </div>
          </div>

          <div className="proof-float proof-float--sites">
            <span className="proof-float-value">30+</span>
            <span className="proof-float-label">sites shipped</span>
            <span className="proof-bars">
              <span style={{ height: '34%' }} />
              <span style={{ height: '52%' }} />
              <span style={{ height: '44%' }} />
              <span style={{ height: '68%' }} />
              <span style={{ height: '84%' }} />
              <span style={{ height: '100%' }} />
            </span>
          </div>

          <div className="proof-float proof-float--rating">
            <span className="proof-stars">★★★★★</span>
            <span className="proof-float-value">
              4.9<span className="proof-float-sub">/5</span>
            </span>
            <span className="proof-float-label">average client rating</span>
          </div>
        </div>
      </div>

      <div className="container hero-foot">
        <p className="hero-identity">
          <span className="hero-identity-name">{site.name}</span>
          <span className="hero-identity-sep" aria-hidden="true">·</span>
          <span>{site.location}</span>
        </p>
        <p className="hero-time">
          <span className="status-dot" aria-hidden="true" />
          <LocalTime />
        </p>
        <a className="hero-scroll" href="#about">
          Scroll
          <Icon name="arrow-down" size={14} />
        </a>
      </div>
    </section>
  )
}

function LaunchStrip() {
  return (
    <div className="launch-strip">
      <div className="container launch-inner">
        <span className="launch-label">Recent launches</span>
        <ul className="launch-list">
          {work.projects.map((project) => (
            <li key={project.domain}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <span className="live-dot" aria-hidden="true" />
                {project.domain}
              </a>
            </li>
          ))}
        </ul>
        <a className="launch-more" href="#work">
          All work
          <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          id="about-title"
          number={about.number}
          label={about.label}
          heading={about.heading}
        />

        <div className="about-grid">
          <div className="about-media" data-reveal>
            <Portrait />
          </div>

          <div className="about-body" data-reveal style={{ '--delay': '90ms' }}>
            <p className="about-lead">{about.intro}</p>
            <p className="about-text">{about.body}</p>

            <ul className="about-points">
              {about.points.map((point) => (
                <li key={point}>
                  <span className="about-check" aria-hidden="true">
                    <Icon name="check" size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <dl className="about-meta">
              {about.meta.map((item) => (
                <div className="about-meta-row" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <p className="about-note">{about.note}</p>
          </div>
        </div>

        <div className="promise" data-reveal>
          <span className="promise-label">Working belief</span>
          <p>{about.manifesto}</p>
          <span className="promise-mark" aria-hidden="true">
            <Icon name="check" size={18} />
          </span>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          id="services-title"
          number={servicesIntro.number}
          label={servicesIntro.label}
          heading={servicesIntro.heading}
          intro={servicesIntro.intro}
        />

        <div className="service-grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              key={service.number}
              data-reveal
              style={{ '--delay': `${index * 60}ms` }}
            >
              <div className="service-top">
                <span className="service-icon" aria-hidden="true">
                  <Icon name={serviceIcons[index] ?? 'layout'} size={20} />
                </span>
                <span className="service-num">{service.number}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-tags" aria-label={`${service.title} includes`}>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="services-foot" data-reveal>
          <p>{servicesIntro.note}</p>
          <a className="text-link" href="#contact">
            Talk about your project
            <Icon name="arrow-right" size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          number={work.number}
          label={work.label}
          heading={work.heading}
          intro={work.intro}
        />

        <div className="work-grid">
          {work.projects.map((project, index) => (
            <a
              className="work-card"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={project.domain}
              data-reveal
              style={{ '--delay': `${index * 60}ms` }}
            >
              <span className="work-card-bar">
                <span className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="work-card-domain">{project.domain}</span>
                <span className="live-badge">
                  <span className="live-dot" aria-hidden="true" />
                  Live
                </span>
              </span>

              <span className="work-card-shot">
                <SitePreview project={project} />
              </span>

              <span className="work-card-body">
                <span className="work-card-sector">{project.sector}</span>
                <span className="work-card-title">
                  {project.domain}
                  <span className="work-card-arrow" aria-hidden="true">
                    <Icon name="arrow-up-right" size={17} />
                  </span>
                </span>
                <span className="work-card-desc">{project.description}</span>
                <span className="work-card-cta">
                  Visit live site
                  <Icon name="arrow-up-right" size={14} />
                </span>
              </span>

              <span className="sr-only">Opens {project.domain} in a new tab.</span>
            </a>
          ))}
        </div>

        <div className="work-ledger" data-reveal>
          <div className="work-ledger-head">
            <span className="work-ledger-label">{work.ledger.label}</span>
            <p>{work.ledger.note}</p>
          </div>
          <ul className="work-ledger-list">
            {work.ledger.items.map((item) => (
              <li key={item.sector}>
                <span className="work-ledger-sector">{item.sector}</span>
                <span className="work-ledger-detail">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="work-foot" data-reveal>
          <p>{work.note}</p>
          <a
            className="text-link"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {work.cta}
            <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

const PREVIEW_BRAND_MAX = 40
const PREVIEW_TAGLINE_MAX = 110
const CANVAS_DISPLAY = '"Space Grotesk", "Helvetica Neue", Arial, sans-serif'
const CANVAS_BODY = '"Manrope", "Helvetica Neue", Arial, sans-serif'

function normalisePreview(draft) {
  const categories = playground.categories
  const accents = playground.accents

  return {
    brand: String(draft.brand ?? '').slice(0, PREVIEW_BRAND_MAX).trim(),
    tagline: String(draft.tagline ?? '').slice(0, PREVIEW_TAGLINE_MAX).trim(),
    category: categories.some((item) => item.id === draft.category)
      ? draft.category
      : playground.defaults.category,
    accent: accents.some((item) => item.id === draft.accent)
      ? draft.accent
      : playground.defaults.accent,
  }
}

function toBase64Url(value) {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })

  return window
    .btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function fromBase64Url(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  const binary = window.atob(padded)
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function encodePreviewDraft(draft) {
  const safe = normalisePreview(draft)
  return toBase64Url(
    JSON.stringify({
      v: 1,
      b: safe.brand,
      t: safe.tagline,
      c: safe.category,
      a: safe.accent,
    }),
  )
}

function decodePreviewDraft(value) {
  if (!value || value.length > 1600) return null

  try {
    const data = JSON.parse(fromBase64Url(value))
    if (!data || data.v !== 1) return null

    const brand = String(data.b ?? '').slice(0, PREVIEW_BRAND_MAX).trim()
    if (!brand) return null

    return normalisePreview({
      brand,
      tagline: String(data.t ?? '').slice(0, PREVIEW_TAGLINE_MAX),
      category: data.c,
      accent: data.a,
    })
  } catch {
    return null
  }
}

function readPreviewState() {
  if (typeof window === 'undefined') {
    return { draft: { ...playground.defaults }, restored: false }
  }

  const encoded = new URLSearchParams(window.location.search).get('preview')
  const decoded = decodePreviewDraft(encoded)
  return decoded
    ? { draft: decoded, restored: true }
    : { draft: { ...playground.defaults }, restored: false }
}

function buildPreviewUrl(draft) {
  const url = new URL(window.location.href)
  url.searchParams.set('preview', encodePreviewDraft(draft))
  url.hash = 'playground'
  return url.toString()
}

function replaceLocationWithPreview(draft) {
  if (!window.history?.replaceState) return
  window.history.replaceState(null, '', buildPreviewUrl(draft))
}

function buildWhatsAppUrl(draft) {
  const safe = normalisePreview(draft)
  const category =
    playground.categories.find((item) => item.id === safe.category) ??
    playground.categories[0]
  const accent =
    playground.accents.find((item) => item.id === safe.accent) ??
    playground.accents[0]
  const previewUrl = buildPreviewUrl(safe)
  const message = `Hi Mohammed, I've made a website preview for ${safe.brand} on your playground.\n\nIt's a ${category.label} layout with a ${accent.label} accent: ${previewUrl}\n\nI'd like to talk about building it for real.`

  return `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(message)}`
}

function slugify(value) {
  return (
    String(value ?? '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 32) || 'website'
  )
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {
      // Older or permission-restricted browsers fall through to execCommand.
    }
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()

  if (!copied) throw new Error('Copy failed')
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 4000)
}

function tint(hex, alpha) {
  const clean = String(hex).replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((character) => `${character}${character}`)
          .join('')
      : clean
  const number = Number.parseInt(full, 16)
  const red = (number >> 16) & 255
  const green = (number >> 8) & 255
  const blue = number & 255
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function paintRoundRect(ctx, x, y, width, height, radius, fill, stroke, lineWidth = 1) {
  roundedRectPath(ctx, x, y, width, height, radius)
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill()
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = lineWidth
    ctx.stroke()
  }
}

function wrapCanvasText(ctx, value, maxWidth, maxLines) {
  const words = String(value ?? '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean)
  if (!words.length) return []

  const lines = []
  let index = 0

  while (index < words.length && lines.length < maxLines) {
    let line = words[index]
    index += 1

    while (index < words.length) {
      const candidate = `${line} ${words[index]}`
      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate
        index += 1
      } else {
        break
      }
    }

    lines.push(line)
  }

  if (index < words.length) {
    let last = lines[lines.length - 1]
    while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1)
    }
    lines[lines.length - 1] = `${last.trimEnd()}…`
  }

  return lines
}

function fitCanvasText(ctx, value, maxWidth, maxLines, startSize, minSize, weight, family) {
  let size = startSize
  let lines = []

  while (size >= minSize) {
    ctx.font = `${weight} ${size}px ${family}`
    lines = wrapCanvasText(ctx, value, maxWidth, maxLines)
    if (lines.every((line) => ctx.measureText(line).width <= maxWidth + 0.5)) break
    size -= 2
  }

  return { lines, size }
}

function drawCanvasLines(ctx, lines, x, firstBaseline, lineHeight) {
  lines.forEach((line, index) => {
    ctx.fillText(line, x, firstBaseline + index * lineHeight)
  })
}

async function renderPreviewImage(draft, category, accent) {
  if (document.fonts?.load) {
    try {
      await Promise.all([
        document.fonts.load('600 44px "Space Grotesk"'),
        document.fonts.load('500 20px "Manrope"'),
      ])
    } catch {
      // The system fallback fonts still produce a complete image.
    }
  }

  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available')

  const safe = normalisePreview(draft)
  const brand = safe.brand || 'Your brand'
  const tagline =
    safe.tagline || 'A clear, considered website for your business.'
  const ink = '#0c1310'
  const muted = '#5a655f'
  const paper = '#f3f6f2'
  const surface = '#ffffff'
  const soft = '#fbfcfa'
  const line = '#dde6de'
  const shareDomain = `${slugify(brand).slice(0, 24)}.chennai`

  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'

  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 1080, 1350)

  const glow = ctx.createRadialGradient(970, 70, 10, 970, 70, 520)
  glow.addColorStop(0, tint(accent.value, 0.18))
  glow.addColorStop(1, tint(accent.value, 0))
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 1080, 620)

  ctx.font = `600 30px ${CANVAS_DISPLAY}`
  const wordmarkWidth = ctx.measureText('Sabri').width
  ctx.fillStyle = ink
  ctx.fillText('Sabri', 72, 102)
  ctx.fillStyle = accent.value
  ctx.fillText('.dev', 72 + wordmarkWidth, 102)

  ctx.font = `700 14px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  ctx.textAlign = 'right'
  ctx.fillText('WEBSITE PREVIEW · CHENNAI', 1008, 100)

  ctx.strokeStyle = line
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(72, 136)
  ctx.lineTo(1008, 136)
  ctx.stroke()

  ctx.textAlign = 'left'
  ctx.font = `700 15px ${CANVAS_BODY}`
  ctx.fillStyle = accent.value
  ctx.fillText(category.kicker, 72, 194)

  const brandType = fitCanvasText(ctx, brand, 936, 2, 84, 48, '600', CANVAS_DISPLAY)
  const brandLineHeight = Math.round(brandType.size * 1.06)
  ctx.fillStyle = ink
  drawCanvasLines(ctx, brandType.lines, 72, 284, brandLineHeight)
  const lastBrandBaseline = 284 + Math.max(brandType.lines.length - 1, 0) * brandLineHeight

  const taglineType = fitCanvasText(
    ctx,
    tagline,
    840,
    2,
    30,
    22,
    '500',
    CANVAS_BODY,
  )
  ctx.fillStyle = muted
  const taglineBaseline = lastBrandBaseline + 48
  drawCanvasLines(ctx, taglineType.lines, 72, taglineBaseline, 39)

  const cardX = 64
  const cardY = 546
  const cardW = 952
  const cardH = 628
  const heroTop = cardY + 58
  const heroH = 336
  const itemsTop = heroTop + heroH
  const itemsH = 172
  const cardBottom = cardY + cardH

  ctx.save()
  ctx.shadowColor = 'rgba(12, 19, 16, 0.16)'
  ctx.shadowBlur = 48
  ctx.shadowOffsetY = 24
  paintRoundRect(ctx, cardX, cardY, cardW, cardH, 34, surface)
  ctx.restore()
  paintRoundRect(ctx, cardX, cardY, cardW, cardH, 34, null, line)

  ctx.save()
  roundedRectPath(ctx, cardX, cardY, cardW, cardH, 34)
  ctx.clip()

  ctx.fillStyle = soft
  ctx.fillRect(cardX, cardY, cardW, 58)
  ;[0, 1, 2].forEach((index) => {
    ctx.beginPath()
    ctx.arc(92 + index * 16, cardY + 29, 4.5, 0, Math.PI * 2)
    ctx.fillStyle = '#d2ddd4'
    ctx.fill()
  })

  ctx.font = `600 15px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  ctx.fillText(shareDomain, 154, cardY + 34)

  paintRoundRect(ctx, 856, cardY + 13, 136, 32, 16, tint(accent.value, 0.12))
  ctx.font = `700 11px ${CANVAS_BODY}`
  ctx.fillStyle = accent.value
  ctx.textAlign = 'center'
  ctx.fillText('LIVE PREVIEW', 924, cardY + 34)
  ctx.textAlign = 'left'

  ctx.strokeStyle = line
  ctx.beginPath()
  ctx.moveTo(cardX, cardY + 58)
  ctx.lineTo(cardX + cardW, cardY + 58)
  ctx.stroke()

  ctx.fillStyle = surface
  ctx.fillRect(cardX, heroTop, cardW, heroH)

  ctx.font = `600 15px ${CANVAS_DISPLAY}`
  ctx.fillStyle = ink
  const miniLogoType = fitCanvasText(ctx, brand, 480, 1, 15, 10, '600', CANVAS_DISPLAY)
  ctx.fillText(miniLogoType.lines[0] ?? brand, 96, heroTop + 35)

  ctx.font = `700 9px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  const miniNav = [...category.nav, category.cta].slice(0, 4)
  miniNav.forEach((label, index) => {
    ctx.fillText(String(label).toUpperCase(), 648 + index * 82, heroTop + 35)
  })

  ctx.strokeStyle = line
  ctx.beginPath()
  ctx.moveTo(96, heroTop + 56)
  ctx.lineTo(984, heroTop + 56)
  ctx.stroke()

  paintRoundRect(ctx, 660, heroTop + 78, 324, 240, 26, tint(accent.value, 0.07))
  ctx.beginPath()
  ctx.arc(822, heroTop + 188, 91, 0, Math.PI * 2)
  ctx.fillStyle = accent.soft
  ctx.fill()
  ctx.strokeStyle = tint(accent.value, 0.38)
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(822, heroTop + 188, 66, 0, Math.PI * 2)
  ctx.fillStyle = accent.value
  ctx.fill()

  ctx.font = `600 58px ${CANVAS_DISPLAY}`
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.fillText(brand.charAt(0).toUpperCase() || 'S', 822, heroTop + 208)
  ctx.font = `700 10px ${CANVAS_BODY}`
  ctx.fillStyle = tint(accent.value, 0.85)
  ctx.fillText(`${category.label.toUpperCase()} / 2026`, 822, heroTop + 295)
  ctx.textAlign = 'left'

  ctx.font = `700 12px ${CANVAS_BODY}`
  ctx.fillStyle = accent.value
  ctx.fillText(category.kicker, 104, heroTop + 94)

  const miniBrandType = fitCanvasText(ctx, brand, 500, 2, 40, 22, '600', CANVAS_DISPLAY)
  const miniBrandLineHeight = Math.round(miniBrandType.size * 1.06)
  ctx.fillStyle = ink
  drawCanvasLines(ctx, miniBrandType.lines, 104, heroTop + 142, miniBrandLineHeight)
  const miniBrandBottom =
    heroTop + 142 + Math.max(miniBrandType.lines.length - 1, 0) * miniBrandLineHeight

  const miniTaglineType = fitCanvasText(
    ctx,
    tagline,
    500,
    2,
    18,
    13,
    '500',
    CANVAS_BODY,
  )
  ctx.fillStyle = muted
  drawCanvasLines(ctx, miniTaglineType.lines, 104, miniBrandBottom + 32, 24)

  const ctaLabel = category.cta
  ctx.font = `600 15px ${CANVAS_BODY}`
  const ctaWidth = Math.max(150, Math.round(ctx.measureText(ctaLabel).width) + 52)
  paintRoundRect(ctx, 104, heroTop + 260, ctaWidth, 44, 22, accent.value)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(ctaLabel, 104 + 26, heroTop + 288)

  ctx.beginPath()
  ctx.arc(104 + ctaWidth + 22, heroTop + 282, 4, 0, Math.PI * 2)
  ctx.fillStyle = accent.value
  ctx.fill()
  ctx.font = `600 12px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  if (104 + ctaWidth + 42 < 620) {
    ctx.fillText(category.note, 104 + ctaWidth + 38, heroTop + 286)
  }

  ctx.fillStyle = soft
  ctx.fillRect(cardX, itemsTop, cardW, itemsH)
  ctx.strokeStyle = line
  ctx.beginPath()
  ctx.moveTo(cardX, itemsTop)
  ctx.lineTo(cardX + cardW, itemsTop)
  ctx.stroke()

  category.items.slice(0, 3).forEach((item, index) => {
    const itemX = 88 + index * 306
    const itemY = itemsTop + 18
    paintRoundRect(ctx, itemX, itemY, 292, 134, 16, surface, line)

    ctx.font = `700 10px ${CANVAS_BODY}`
    ctx.fillStyle = accent.value
    ctx.fillText(`0${index + 1}`, itemX + 18, itemY + 26)

    const itemTitleType = fitCanvasText(
      ctx,
      item.title,
      258,
      1,
      17,
      12,
      '600',
      CANVAS_DISPLAY,
    )
    ctx.font = `600 ${itemTitleType.size}px ${CANVAS_DISPLAY}`
    ctx.fillStyle = ink
    ctx.fillText(itemTitleType.lines[0] ?? item.title, itemX + 18, itemY + 56)

    ctx.font = `500 13px ${CANVAS_BODY}`
    ctx.fillStyle = muted
    const bodyLines = wrapCanvasText(ctx, item.body, 254, 2)
    drawCanvasLines(ctx, bodyLines, itemX + 18, itemY + 84, 18)
  })

  ctx.fillStyle = surface
  ctx.fillRect(cardX, itemsTop + itemsH, cardW, cardH - 58 - heroH - itemsH)
  ctx.strokeStyle = line
  ctx.beginPath()
  ctx.moveTo(cardX, itemsTop + itemsH)
  ctx.lineTo(cardX + cardW, itemsTop + itemsH)
  ctx.stroke()

  ctx.beginPath()
  ctx.arc(92, cardBottom - 31, 4, 0, Math.PI * 2)
  ctx.fillStyle = accent.value
  ctx.fill()
  ctx.font = `600 12px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  ctx.fillText(category.note, 106, cardBottom - 27)
  ctx.textAlign = 'right'
  ctx.font = `700 10px ${CANVAS_BODY}`
  ctx.fillStyle = '#738078'
  ctx.fillText('CONCEPT HOMEPAGE · CHENNAI', 984, cardBottom - 27)
  ctx.textAlign = 'left'

  ctx.restore()

  ctx.font = `600 25px ${CANVAS_DISPLAY}`
  ctx.fillStyle = ink
  ctx.fillText('Like this direction?', 72, 1236)
  ctx.font = `500 16px ${CANVAS_BODY}`
  ctx.fillStyle = muted
  ctx.fillText('Tell Mohammed. The image and preview link are ready to send.', 72, 1268)

  paintRoundRect(ctx, 742, 1206, 266, 58, 29, '#0e9f6e')
  ctx.textAlign = 'center'
  ctx.font = `700 15px ${CANVAS_BODY}`
  ctx.fillStyle = '#ffffff'
  ctx.fillText('WhatsApp Mohammed', 875, 1231)
  ctx.font = `500 11px ${CANVAS_BODY}`
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)'
  ctx.fillText('+91 94440 48660', 875, 1250)
  ctx.textAlign = 'left'

  ctx.strokeStyle = line
  ctx.beginPath()
  ctx.moveTo(72, 1300)
  ctx.lineTo(1008, 1300)
  ctx.stroke()

  ctx.font = `700 10px ${CANVAS_BODY}`
  ctx.fillStyle = '#748078'
  ctx.fillText('CONCEPT PREVIEW · NOT A LIVE WEBSITE', 72, 1324)
  ctx.textAlign = 'right'
  ctx.fillText('SABRI.DEV · CHENNAI', 1008, 1324)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('The share image could not be created'))
    }, 'image/png')
  })
}

function Playground() {
  const [initial] = useState(readPreviewState)
  const [draft, setDraft] = useState(initial.draft)
  const [restored] = useState(initial.restored)
  const [status, setStatus] = useState('')
  const [fallbackUrl, setFallbackUrl] = useState('')
  const [shareState, setShareState] = useState('idle')

  const category =
    playground.categories.find((item) => item.id === draft.category) ??
    playground.categories[0]
  const accent =
    playground.accents.find((item) => item.id === draft.accent) ??
    playground.accents[0]

  const brand = draft.brand.trim() || 'Your brand'
  const tagline =
    draft.tagline.trim() || 'A short line about what you do and who you do it for.'
  const initialMark = brand.charAt(0).toUpperCase() || 'S'
  const previewDomain = `${slugify(brand).slice(0, 24)}.chennai`
  const brandEmpty = !draft.brand.trim()
  const isDirty =
    draft.brand !== playground.defaults.brand ||
    draft.tagline !== playground.defaults.tagline ||
    draft.category !== playground.defaults.category ||
    draft.accent !== playground.defaults.accent

  const previewStyle = {
    '--pg-accent': accent.value,
    '--pg-soft': accent.soft,
  }

  const updateDraft = (patch) => {
    setDraft((current) => ({ ...current, ...patch }))
    setStatus('')
    setFallbackUrl('')
  }

  const resetDraft = () => {
    setDraft({ ...playground.defaults })
    setStatus('Reset to the demo brand.')
    setFallbackUrl('')
  }

  const copyPreviewLink = async () => {
    if (brandEmpty) return

    const url = buildPreviewUrl(draft)
    replaceLocationWithPreview(draft)

    try {
      await copyText(url)
      setFallbackUrl('')
      setStatus('Preview link copied — it carries this exact brand, layout and accent.')
    } catch {
      setStatus('Your preview link is ready in the address bar — select and copy it from there.')
    }
  }

  const sharePreview = async () => {
    if (brandEmpty || shareState === 'working') return

    setShareState('working')
    setFallbackUrl('')
    setStatus('Preparing your preview image…')

    const safe = normalisePreview(draft)
    const previewUrl = buildPreviewUrl(safe)
    const filename = `${slugify(safe.brand)}-website-preview.png`
    const message = `Hi Mohammed, I've made a website preview for ${safe.brand} on your playground.\n\n${previewUrl}\n\nI'd like to talk about building it for real.`

    try {
      const blob = await renderPreviewImage(safe, category, accent)
      const file =
        typeof File === 'function'
          ? new File([blob], filename, { type: 'image/png' })
          : null

      replaceLocationWithPreview(safe)

      let canShareImage = false
      if (file && typeof navigator.share === 'function') {
        if (typeof navigator.canShare === 'function') {
          try {
            canShareImage = navigator.canShare({ files: [file] })
          } catch {
            canShareImage = false
          }
        } else {
          canShareImage = true
        }
      }

      if (file && canShareImage) {
        try {
          await navigator.share({
            files: [file],
            title: `${safe.brand} — website preview`,
            text: message,
          })
          setStatus('Shared. If you chose WhatsApp, just press send in the chat with Mohammed.')
          return
        } catch (error) {
          if (error?.name === 'AbortError') {
            setStatus('Share cancelled — nothing was sent. You can try again or copy the preview link.')
            return
          }
        }
      }

      downloadBlob(blob, filename)
      const whatsappUrl = buildWhatsAppUrl(safe)
      setFallbackUrl(whatsappUrl)
      setStatus('Image downloaded. WhatsApp is opening — attach the image and press send.')
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    } catch {
      setStatus('The preview image could not be created. Try “Copy preview link” instead.')
    } finally {
      setShareState('idle')
    }
  }

  return (
    <section className="section playground" id="playground" aria-labelledby="playground-title">
      <div className="container">
        <SectionHead
          id="playground-title"
          number={playgroundIntro.number}
          label={playgroundIntro.label}
          heading={playgroundIntro.heading}
          intro={playgroundIntro.intro}
        />

        <div className="playground-shell" data-reveal>
          <div className="playground-editor">
            <div className="playground-editor-top">
              <span className="playground-pill">
                <span className="status-dot" aria-hidden="true" />
                Live editor
              </span>
              <div className="playground-editor-actions">
                {restored ? (
                  <span className="playground-pill playground-pill--soft">
                    Shared preview loaded
                  </span>
                ) : null}
                {isDirty ? (
                  <button className="playground-reset" type="button" onClick={resetDraft}>
                    Reset
                  </button>
                ) : !restored ? (
                  <span className="playground-pill playground-pill--muted">Demo brand</span>
                ) : null}
              </div>
            </div>

            <div className="playground-editor-heading">
              <h3>Make it yours.</h3>
              <p>
                Put in your name and what you do. The homepage on the right updates as
                you type.
              </p>
            </div>

            <div className="playground-form">
              <div className="playground-field">
                <div className="playground-label-row">
                  <label htmlFor="playground-brand">Business name</label>
                  <span aria-hidden="true">
                    {draft.brand.length}/{PREVIEW_BRAND_MAX}
                  </span>
                </div>
                <input
                  id="playground-brand"
                  type="text"
                  value={draft.brand}
                  maxLength={PREVIEW_BRAND_MAX}
                  autoComplete="organization"
                  placeholder="e.g. Kumar Textiles"
                  onChange={(event) => updateDraft({ brand: event.target.value })}
                />
              </div>

              <div className="playground-field">
                <div className="playground-label-row">
                  <label htmlFor="playground-tagline">What do you do?</label>
                  <span aria-hidden="true">
                    {draft.tagline.length}/{PREVIEW_TAGLINE_MAX}
                  </span>
                </div>
                <textarea
                  id="playground-tagline"
                  value={draft.tagline}
                  maxLength={PREVIEW_TAGLINE_MAX}
                  rows={2}
                  placeholder="One line about the business, in your own words."
                  aria-describedby="playground-tagline-hint"
                  onChange={(event) => updateDraft({ tagline: event.target.value })}
                />
                <p className="playground-hint" id="playground-tagline-hint">
                  Keep it short — like something you&apos;d say to a customer.
                </p>
              </div>

              <fieldset className="playground-fieldset">
                <legend>Business type</legend>
                <div className="playground-options playground-options--categories">
                  {playground.categories.map((item) => (
                    <button
                      type="button"
                      className={`playground-option ${draft.category === item.id ? 'is-active' : ''}`}
                      aria-pressed={draft.category === item.id}
                      onClick={() => updateDraft({ category: item.id })}
                      key={item.id}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="playground-fieldset">
                <legend>Accent colour</legend>
                <div className="playground-options playground-options--accents">
                  {playground.accents.map((item) => (
                    <button
                      type="button"
                      className={`playground-option playground-option--accent ${draft.accent === item.id ? 'is-active' : ''}`}
                      aria-pressed={draft.accent === item.id}
                      onClick={() => updateDraft({ accent: item.id })}
                      key={item.id}
                    >
                      <span
                        className="playground-swatch"
                        style={{ '--swatch': item.value }}
                        aria-hidden="true"
                      >
                        {draft.accent === item.id ? <Icon name="check" size={10} /> : null}
                      </span>
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="playground-actions">
              <button
                type="button"
                className="button button--dark playground-share-button"
                onClick={sharePreview}
                disabled={brandEmpty || shareState === 'working'}
              >
                <Icon name="whatsapp" size={16} />
                {shareState === 'working' ? 'Preparing image…' : 'Send preview'}
              </button>
              <button
                type="button"
                className="button button--ghost"
                onClick={copyPreviewLink}
                disabled={brandEmpty}
              >
                <Icon name="link" size={16} />
                Copy preview link
              </button>
            </div>

            <p className="playground-help">
              Sends a share card and a link to Mohammed. On desktop, the image downloads
              and WhatsApp opens with your message ready.
            </p>

            <div className="playground-feedback" aria-live="polite" aria-atomic="true">
              <p className="playground-status" role="status">
                {status}
              </p>
              {fallbackUrl ? (
                <a
                  className="playground-fallback-link"
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp
                  <Icon name="arrow-up-right" size={13} />
                </a>
              ) : null}
            </div>
          </div>

          <div className="playground-stage">
            <div className="playground-browser">
              <div className="playground-browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="playground-browser-url">{previewDomain}</span>
                <span className="playground-live">
                  <span className="live-dot" aria-hidden="true" />
                  Live preview
                </span>
              </div>

              <div className="playground-preview" style={previewStyle} aria-hidden="true">
                <div className="playground-site">
                  <div className="playground-site-nav">
                    <span className="playground-site-logo">{brand}</span>
                    <span className="playground-site-links">
                      {category.nav.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </span>
                    <span className="playground-site-button">{category.cta}</span>
                  </div>

                  <div className="playground-site-hero">
                    <div className="playground-site-copy">
                      <span className="playground-site-kicker">{category.kicker}</span>
                      <h4>{brand}</h4>
                      <p>{tagline}</p>
                      <span className="playground-site-note">
                        <span className="playground-site-dot" />
                        {category.note}
                      </span>
                    </div>

                    <div className="playground-site-art">
                      <span className="playground-art-ring" />
                      <span className="playground-art-disc">
                        <span>{initialMark}</span>
                      </span>
                      <span className="playground-art-label">
                        {category.label} / 2026
                      </span>
                    </div>
                  </div>

                  <div className="playground-site-items">
                    {category.items.map((item, index) => (
                      <div className="playground-site-item" key={item.title}>
                        <span className="playground-item-index">0{index + 1}</span>
                        <span className="playground-item-title">{item.title}</span>
                        <span className="playground-item-body">{item.body}</span>
                      </div>
                    ))}
                  </div>

                  <div className="playground-site-foot">
                    <span>Chennai, IN</span>
                    <span>{category.cta}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="playground-stage-foot">
              <span>Concept preview — not a live site</span>
              <span>
                {category.label} <span aria-hidden="true">/</span> {accent.label}
              </span>
            </div>

            <p className="sr-only" aria-live="polite">
              Preview updated to the {category.label} layout with the {accent.label} accent.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function DesignLab() {
  const [directionId, setDirectionId] = useState(designLab.directions[0].id)
  const [paletteId, setPaletteId] = useState(designLab.palettes[0].id)

  const direction =
    designLab.directions.find((item) => item.id === directionId) ?? designLab.directions[0]
  const palette = designLab.palettes.find((item) => item.id === paletteId) ?? designLab.palettes[0]

  const previewStyle = {
    '--lab-bg': palette.bg,
    '--lab-fg': palette.fg,
    '--lab-accent': palette.accent,
  }

  return (
    <div className="lab" data-reveal>
      <div className="lab-copy">
        <p className="lab-eyebrow">
          <span className="lab-eyebrow-mark" aria-hidden="true" />
          {designLab.label}
        </p>
        <h3 className="lab-heading">{designLab.heading}</h3>
        <p className="lab-description">{designLab.description}</p>

        <fieldset className="lab-field">
          <legend>Choose a direction</legend>
          <div className="direction-list">
            {designLab.directions.map((item) => (
              <button
                type="button"
                className={`direction-button ${directionId === item.id ? 'is-active' : ''}`}
                aria-pressed={directionId === item.id}
                onClick={() => setDirectionId(item.id)}
                key={item.id}
              >
                <span className="direction-sample" aria-hidden="true">Aa</span>
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="lab-field">
          <legend>Try a palette</legend>
          <div className="palette-list">
            {designLab.palettes.map((item) => (
              <button
                type="button"
                className={`palette-button ${paletteId === item.id ? 'is-active' : ''}`}
                aria-pressed={paletteId === item.id}
                onClick={() => setPaletteId(item.id)}
                key={item.id}
                style={{
                  '--swatch-bg': item.bg,
                  '--swatch-fg': item.fg,
                  '--swatch-accent': item.accent,
                }}
              >
                <span className="palette-chip" aria-hidden="true">
                  <span />
                  <span />
                </span>
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <p className="lab-concept">{designLab.concept}</p>
      </div>

      <div className="lab-stage">
        <div
          className={`lab-preview direction-${direction.id}`}
          style={previewStyle}
          aria-hidden="true"
        >
          <div className="lab-browser">
            <span className="lab-browser-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="lab-browser-url">lumen.studio — direction study</span>
            <span className="lab-browser-index">2026</span>
          </div>

          <div className="lab-canvas">
            <span className="lab-shape lab-shape--one" />
            <span className="lab-shape lab-shape--two" />

            <div className="lab-nav">
              <span className="lab-logo">LUMEN<span>®</span></span>
              <span className="lab-links">
                <span>Collection</span>
                <span>Studio</span>
                <span>Contact</span>
              </span>
              <span className="lab-menu-label">Menu</span>
            </div>

            <div className="lab-copy-inner">
              <span className="lab-kicker">{direction.kicker}</span>
              <h4 className="lab-heading-preview">{direction.heading}</h4>
              <p className="lab-body">{direction.body}</p>
              <span className="lab-cta">
                {direction.cta}
                <Icon name="arrow-up-right" size={12} />
              </span>
            </div>

            <div className="lab-mini-foot">
              <span>
                Study / {String(designLab.directions.indexOf(direction) + 1).padStart(2, '0')}
              </span>
              <span>Chennai, IN</span>
            </div>
          </div>
        </div>

        <div className="lab-caption">
          <span>
            {direction.label} <span aria-hidden="true">/</span> {palette.label}
          </span>
          <span>Concept study — not client work</span>
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        Preview updated to the {direction.label} direction with the {palette.label} palette.
      </span>
    </div>
  )
}

function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead
          id="process-title"
          number={processIntro.number}
          label={processIntro.label}
          heading={processIntro.heading}
          intro={processIntro.intro}
        />

        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article
              className="process-card"
              key={step.number}
              data-reveal
              style={{ '--delay': `${index * 65}ms` }}
            >
              <div className="process-top">
                <span className="process-number">{step.number}</span>
                <span className="process-detail">{step.detail}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <DesignLab />
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHead
          id="testimonials-title"
          number={testimonialsIntro.number}
          label={testimonialsIntro.label}
          heading={testimonialsIntro.heading}
          intro={testimonialsIntro.intro}
        />

        <div className="quote-grid">
          {testimonials.map((testimonial, index) => (
            <figure
              className="quote-card"
              key={testimonial.role}
              data-reveal
              style={{ '--delay': `${index * 90}ms` }}
            >
              <div className="quote-top">
                <div
                  className="quote-stars"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  <span aria-hidden="true">{'★'.repeat(testimonial.rating)}</span>
                </div>
                <span className="quote-badge">Verified client</span>
              </div>
              <blockquote>
                <p>{testimonial.quote}</p>
              </blockquote>
              <figcaption className="quote-cite">
                <span className="quote-avatar" aria-hidden="true">
                  {testimonial.role.charAt(0)}
                </span>
                <span className="quote-person">
                  <strong>{testimonial.role}</strong>
                  <span>{testimonial.place}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div className="contact-top">
            <span className="contact-label">
              <span className="contact-number">{contact.number}</span>
              {contact.label}
            </span>
            <span className="contact-available">
              <span className="status-dot status-dot--light" aria-hidden="true" />
              {site.availability}
            </span>
          </div>

          <div className="contact-grid">
            <div className="contact-copy">
              <h2 className="contact-title" id="contact-title">
                <span>{contact.heading.lead}</span>
                <span className="contact-title-accent">{contact.heading.accent}</span>
              </h2>
              <p className="contact-description">{contact.description}</p>

              <div className="contact-actions">
                <WhatsAppButton className="button--light" iconSize={17}>
                  Chat on WhatsApp
                </WhatsAppButton>
                <a className="button button--outline" href={site.emailHref}>
                  <Icon name="mail" size={16} />
                  Email Mohammed
                </a>
              </div>

              <p className="contact-reply">
                <span className="status-dot status-dot--light" aria-hidden="true" />
                {contact.replyNote}
              </p>
            </div>

            <aside className="contact-details" aria-label="Contact details">
              <div className="contact-detail">
                <span>Phone / WhatsApp</span>
                <a href={`tel:+${site.phoneRaw}`}>{site.phoneDisplay}</a>
              </div>
              <div className="contact-detail">
                <span>Email</span>
                <a href={site.emailHref}>{site.email}</a>
              </div>
              <div className="contact-detail">
                <span>Studio</span>
                <p>{site.location}</p>
              </div>
              <div className="contact-detail">
                <span>Local time</span>
                <p><LocalTime /></p>
              </div>
              <div className="contact-detail">
                <span>Working hours</span>
                <p>{contact.hours}</p>
              </div>
            </aside>
          </div>

          <div className="contact-foot">
            <p>{contact.footnote}</p>
            <p className="contact-coordinates">{contact.coordinates}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ menuOpen = false }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" inert={menuOpen}>
      <div className="container footer-top">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#top" aria-label="Sabri.dev — back to top">
            <Wordmark />
          </a>
          <p className="footer-note">{footer.note}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {[...navLinks, { label: 'Contact', href: '#contact', id: 'contact' }].map((link) => (
            <a href={link.href} key={link.id}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-contact">
          <a
            className="footer-whatsapp"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={15} />
            WhatsApp
          </a>
          <a className="footer-email" href={site.emailHref}>
            {site.email}
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {site.name}
          <span aria-hidden="true"> · </span>
          {site.location}
        </p>
        <p>{footer.credit}</p>
        <a className="footer-back" href="#top">
          Back to top
          <Icon name="arrow-up" size={13} />
        </a>
      </div>
    </footer>
  )
}

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!elements.length) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.08 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function useInitialHashScroll() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return undefined

    let frame = 0
    const scrollToHash = () => {
      const id = decodeURIComponent(hash)
      const target = document.getElementById(id)
      if (!target) return

      frame = window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'start' })
      })
    }

    scrollToHash()
    return () => window.cancelAnimationFrame(frame)
  }, [])
}

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          setActive(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection()

  useReveal()
  useInitialHashScroll()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} activeSection={activeSection} />
      <main id="main" inert={menuOpen}>
        <Hero />
        <LaunchStrip />
        <About />
        <Services />
        <Work />
        <Playground />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer menuOpen={menuOpen} />
    </>
  )
}
