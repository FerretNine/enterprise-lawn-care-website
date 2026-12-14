import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { PAY_URL, PHONE, PHONE_TEL } from '../lib/constants'
import { Icon } from './Icon'

const NAV = [
  { to: '/#services', label: 'Services', hash: 'services' },
  { to: '/#about', label: 'About Us', hash: 'about' },
  { to: '/#our-work', label: 'Our Work', hash: 'our-work' },
  { to: '/holiday-lighting', label: 'Holiday Lighting' },
  { to: '/#service-areas', label: 'Service Areas', hash: 'service-areas' },
  { to: '/#estimate', label: 'Contact', hash: 'estimate' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="site-header">
      <Link to="/" className="logo-link" aria-label="Enterprise Lawn Care home">
        <span className="logo-plate">
          <img src="/assets/logo.png" alt="Enterprise Lawn Care" width={220} height={72} />
        </span>
      </Link>

      <nav className="desk-nav" aria-label="Primary">
        {NAV.map((item) =>
          item.to.startsWith('/#') ? (
            <a key={item.label} href={item.to}>
              {item.label}
            </a>
          ) : (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) => (isActive ? 'on' : undefined)}
            >
              {item.label}
            </NavLink>
          ),
        )}
        <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
          Online Payment
        </a>
      </nav>

      <a className="hph" href={PHONE_TEL}>
        <Icon name="phone" />
        <b>{PHONE}</b>
      </a>

      <a className="hcta" href="/#estimate">
        Request an Estimate <Icon name="arrow" strokeWidth={2.2} />
      </a>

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
          {NAV.map((item) =>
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
          <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
            Online Payment / Pay Now
          </a>
          <a href={PHONE_TEL} className="mobile-phone">
            <Icon name="phone" /> {PHONE}
          </a>
          <a className="btn b-lime" href="/#estimate" onClick={() => setOpen(false)}>
            Request an Estimate <Icon name="arrow" strokeWidth={2.2} />
          </a>
        </nav>
      </div>
    </header>
  )
}
