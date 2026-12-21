import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CONTACT_HREF, ESTIMATE_PATH, PAY_URL, PHONE, PHONE_TEL } from '../lib/constants'
import { Icon } from './Icon'

type NavLinkItem = {
  to: string
  label: string
  hash?: string
}

const NAV: NavLinkItem[] = [
  { to: '/#about', label: 'About Us', hash: 'about' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/#service-areas', label: 'Service Areas', hash: 'service-areas' },
  { to: CONTACT_HREF, label: 'Contact', hash: 'contact' },
]

const SERVICE_ITEMS = [
  { to: '/#services', label: 'Lawn Care' },
  { to: '/holiday-lighting', label: 'Holiday Lighting' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const location = useLocation()
  const servicesId = useId()
  const deskServicesRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)
  const ignoreClickRef = useRef(false)

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!servicesOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setServicesOpen(false)
        deskServicesRef.current?.querySelector<HTMLButtonElement>('.nav-drop-btn')?.focus()
      }
    }
    const onPointer = (e: MouseEvent) => {
      if (!deskServicesRef.current?.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [servicesOpen])

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const openServices = () => {
    clearCloseTimer()
    setServicesOpen(true)
  }

  /** Hover/focus open — suppress the click that often follows hover on desktop. */
  const openServicesFromPointer = () => {
    openServices()
    ignoreClickRef.current = true
    window.setTimeout(() => {
      ignoreClickRef.current = false
    }, 0)
  }

  const scheduleCloseServices = () => {
    clearCloseTimer()
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140)
  }

  const toggleServices = () => {
    if (ignoreClickRef.current) return
    clearCloseTimer()
    setServicesOpen((v) => !v)
  }

  const renderNavLink = (item: NavLinkItem, onNavigate?: () => void) =>
    item.to.startsWith('/#') ? (
      <a key={item.label} href={item.to} onClick={onNavigate}>
        {item.label}
      </a>
    ) : (
      <NavLink
        key={item.label}
        to={item.to}
        className={({ isActive }) => (isActive ? 'on' : undefined)}
        onClick={onNavigate}
      >
        {item.label}
      </NavLink>
    )

  const servicesActive =
    location.pathname === '/holiday-lighting' ||
    (location.pathname === '/' && location.hash === '#services')

  return (
    <header className="site-header">
      <Link to="/" className="logo-link" aria-label="Enterprise Lawn Care home">
        <span className="logo-plate">
          <img src="/assets/logo.png" alt="Enterprise Lawn Care" width={220} height={72} />
        </span>
      </Link>

      <nav className="desk-nav" aria-label="Primary">
        <div
          className={`nav-drop ${servicesOpen ? 'open' : ''} ${servicesActive ? 'on' : ''}`}
          ref={deskServicesRef}
          onMouseEnter={openServicesFromPointer}
          onMouseLeave={scheduleCloseServices}
        >
          <button
            type="button"
            className="nav-drop-btn"
            aria-expanded={servicesOpen}
            aria-controls={servicesId}
            aria-haspopup="menu"
            onClick={toggleServices}
          >
            Services
            <span className="nav-caret" aria-hidden="true" />
          </button>
          <div
            id={servicesId}
            className="nav-drop-menu"
            role="menu"
            hidden={!servicesOpen}
            onMouseEnter={openServices}
            onMouseLeave={scheduleCloseServices}
          >
            {SERVICE_ITEMS.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>

        {NAV.map((item) => renderNavLink(item))}
        <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
          Online Payment
        </a>
      </nav>

      <a className="hph" href={PHONE_TEL}>
        <Icon name="phone" />
        <b>{PHONE}</b>
      </a>

      <Link className="hcta" to={ESTIMATE_PATH}>
        Request an Estimate <Icon name="arrow" strokeWidth={2.2} />
      </Link>

      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? 'x' : 'menu'} strokeWidth={2.2} />
      </button>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? 'open' : ''}`}
        hidden={!open}
      >
        <nav aria-label="Mobile">
          <div className={`mobile-drop ${mobileServicesOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="mobile-drop-btn"
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services"
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              Services
              <span className="nav-caret" aria-hidden="true" />
            </button>
            <div id="mobile-services" className="mobile-sub" hidden={!mobileServicesOpen}>
              {SERVICE_ITEMS.map((item) =>
                item.to.startsWith('/#') ? (
                  <a key={item.label} href={item.to} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} to={item.to} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>

          {NAV.map((item) => renderNavLink(item, () => setOpen(false)))}
          <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
            Online Payment / Pay Now
          </a>
          <a href={PHONE_TEL} className="mobile-phone">
            <Icon name="phone" /> {PHONE}
          </a>
          <Link className="btn b-lime" to={ESTIMATE_PATH} onClick={() => setOpen(false)}>
            Request an Estimate <Icon name="arrow" strokeWidth={2.2} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
