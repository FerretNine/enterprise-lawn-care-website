import { Link } from 'react-router-dom'
import {
  ADDRESS_CITY,
  ADDRESS_LINE,
  CONTACT_HREF,
  CORE_TOWNS_LIST,
  ESTIMATE_PATH,
  FACEBOOK_URL,
  LEGAL_NAME,
  PAY_URL,
  PHONE,
  PHONE_TEL,
} from '../lib/constants'
import { Icon } from './Icon'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="fg">
        <div>
          <div className="plate">
            <img src="/assets/logo.png" alt="Enterprise Lawn Care" width={200} height={70} />
          </div>
          <p className="foot-blurb">
            The one-stop lawn care solution for {CORE_TOWNS_LIST} neighbors.
          </p>
        </div>
        <div>
          <h5>Services</h5>
          <ul>
            <li>
              <a href="/#services">Lawn Mowing</a>
            </li>
            <li>
              <a href="/#services">Fertilization &amp; Weed Prevention</a>
            </li>
            <li>
              <a href="/#services">Landscaping</a>
            </li>
            <li>
              <a href="/#services">Yard Clean-Up</a>
            </li>
            <li>
              <a href="/#services">Leaf Cleanup</a>
            </li>
            <li>
              <a href="/#services">Gutter Cleaning</a>
            </li>
            <li>
              <a href="/#services">Snow Removal</a>
            </li>
          </ul>
        </div>
        <div>
          <h5>À la carte</h5>
          <ul>
            <li>
              <a href="/#services">Seeding</a>
            </li>
            <li>
              <a href="/#services">Aeration</a>
            </li>
            <li>
              <a href="/#services">Verticut</a>
            </li>
            <li>
              <a href="/#services">Tree &amp; Shrub Care</a>
            </li>
            <li>
              <Link to="/holiday-lighting">Holiday Lighting</Link>
            </li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li>
              <a href="/#about">About Us</a>
            </li>
            <li>
              <Link to="/our-work">Our Work</Link>
            </li>
            <li>
              <a href="/#service-areas">Service Areas</a>
            </li>
            <li>
              <a href={CONTACT_HREF}>Contact</a>
            </li>
            <li>
              <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
                Online Payment
              </a>
            </li>
            <li>
              <Link to={ESTIMATE_PATH}>Request an Estimate</Link>
            </li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <a className="fbig" href={PHONE_TEL}>
            {PHONE}
          </a>
          <p className="foot-addr">
            {ADDRESS_LINE}
            <br />
            {ADDRESS_CITY}
          </p>
          <a
            className="btn b-lime foot-pay"
            href={PAY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pay Now <Icon name="arrow" strokeWidth={2.2} />
          </a>
          <a
            className="fb-link"
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enterprise Lawn Care on Facebook"
          >
            Facebook
          </a>
        </div>
      </div>
      <div className="mega" aria-hidden="true">
        Grain Valley · Odessa · Oak Grove · Blue Springs · Lee’s Summit
      </div>
      <div className="fb">
        <span>
          © {new Date().getFullYear()} {LEGAL_NAME}
        </span>
        <span>Grain Valley · Odessa · Oak Grove · Blue Springs · Lee’s Summit, Missouri</span>
      </div>
      <div className="fstripe stripes" aria-hidden="true" />
    </footer>
  )
}
