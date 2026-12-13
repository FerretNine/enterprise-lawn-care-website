import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { EstimateForm } from '../components/EstimateForm'
import { Icon } from '../components/Icon'
import {
  ADDRESS_FULL,
  HOLIDAY_AREAS,
  PHONE,
  PHONE_TEL,
} from '../lib/constants'

const WHY = [
  {
    icon: 'house' as const,
    title: 'Residential & commercial',
    copy: 'From family homes to storefronts and commercial buildings across our community.',
  },
  {
    icon: 'spark' as const,
    title: 'Custom designs',
    copy: 'Custom designs for any property — tailored so your place shines all season long.',
  },
  {
    icon: 'shield' as const,
    title: 'Professional installation',
    copy: 'Professional, safe installation and maintenance so you can enjoy a bright, stress-free holiday season.',
  },
  {
    icon: 'lights' as const,
    title: 'Energy-efficient LEDs',
    copy: 'Energy-efficient LEDs available for beautiful light with smarter energy use.',
  },
  {
    icon: 'check' as const,
    title: 'Safe & insured',
    copy: 'Safe, reliable, and fully insured holiday lighting services you can trust.',
  },
  {
    icon: 'calendar' as const,
    title: 'Takedown & storage',
    copy: 'Takedown and storage options so your season ends as smoothly as it began.',
  },
]

export function HolidayLighting() {
  useEffect(() => {
    document.title =
      'Holiday Lighting | Enterprise Lawn Care — Grain Valley, Odessa, Oak Grove & Blue Springs, MO'
    return () => {
      document.title =
        'Enterprise Lawn Care | Grain Valley, Odessa, Oak Grove & Blue Springs, MO'
    }
  }, [])

  return (
    <main>
      <section className="hl-hero" aria-labelledby="hl-hero-heading">
        <div>
          <span className="tag" style={{ color: 'var(--lime)' }}>
            Seasonal service
          </span>
          <h1 className="H" id="hl-hero-heading">
            Holiday lighting for homes <span>&amp; businesses</span>
          </h1>
          <p>
            Professional, safe, and beautifully installed holiday lights that make your property shine
            all season long. From family homes to storefronts and commercial buildings, our team
            handles everything: design, installation, maintenance, and takedown, so you can enjoy a
            bright, stress-free holiday season.
          </p>
          <div className="ctas">
            <a className="btn b-lime" href="#holiday-estimate">
              Get a free quote <Icon name="arrow" strokeWidth={2.2} />
            </a>
            <a className="btn b-line" href={PHONE_TEL}>
              <Icon name="phone" /> Call us: {PHONE}
            </a>
          </div>
        </div>
        <div className="hl-hero-pic">
          <img
            src="/assets/gen/holiday.jpg"
            alt="Professionally installed holiday lights on a home at night"
          />
        </div>
      </section>

      <section className="hl-section" aria-labelledby="why-hl-heading">
        <span className="tag">Why choose us</span>
        <h2 className="H" id="why-hl-heading">
          Bright season. <span>Zero stress.</span>
        </h2>
        <p style={{ maxWidth: 640, lineHeight: 1.65, color: '#55565a' }}>
          Ready to light up your season? Get a free holiday lighting quote today. We design,
          install, maintain, and take down — residential and commercial.
        </p>
        <div className="hl-grid">
          {WHY.map((item) => (
            <article className="hl-card" key={item.title}>
              <Icon name={item.icon} strokeWidth={1.4} />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hl-areas" aria-labelledby="hl-areas-heading">
        <span className="tag" style={{ color: 'var(--lime)' }}>
          Areas we service
        </span>
        <h2 className="H" id="hl-areas-heading" style={{ marginTop: 16 }}>
          Proudly serving residential <span style={{ color: 'var(--lime)' }}>&amp; commercial</span>{' '}
          clients in:
        </h2>
        <div className="town-list">
          {HOLIDAY_AREAS.replace(/\.$/, '')
            .split(',')
            .map((town) => (
              <span key={town.trim()}>{town.trim().replace(/^and /, '')}</span>
            ))}
        </div>
        <p style={{ marginTop: 28, color: 'rgba(255,255,255,.65)', maxWidth: 560 }}>
          Lawn care core towns remain Grain Valley, Odessa, Oak Grove &amp; Blue Springs. Holiday
          lighting expands across the greater Kansas City metro.
        </p>
      </section>

      <section className="hl-section" aria-labelledby="gallery-heading">
        <span className="tag">Our holiday lighting gallery</span>
        <h2 className="H" id="gallery-heading">
          Light up <span>the curb.</span>
        </h2>
        <div className="film" style={{ marginTop: 36 }}>
          <figure>
            <img src="/assets/gen/holiday.jpg" alt="Holiday lighting display" />
            <figcaption>Seasonal install</figcaption>
          </figure>
          <figure>
            <img src="/assets/real-striped-home.jpg" alt="Residential property we serve" />
            <figcaption>Homes we serve</figcaption>
          </figure>
          <figure>
            <img src="/assets/real-odessa-sign.jpg" alt="Odessa community entrance" />
            <figcaption>Community pride</figcaption>
          </figure>
          <figure>
            <img src="/assets/real-project-1.jpg" alt="Landscaped property ready for lighting" />
            <figcaption>Property ready</figcaption>
          </figure>
          <figure>
            <img src="/assets/gen/c3-hero.jpg" alt="Sharp lines and curb appeal" />
            <figcaption>Curb appeal</figcaption>
          </figure>
        </div>
      </section>

      <section className="hl-cta-band stripes" id="holiday-estimate" aria-labelledby="hl-est-heading">
        <div>
          <span className="tag" style={{ color: 'var(--ink)' }}>
            Free holiday lighting quote
          </span>
          <h2 className="H" id="hl-est-heading">
            Ready to light up <span>your season?</span>
          </h2>
          <p>
            Contact Us — Enterprise Lawn Care, {ADDRESS_FULL}. Call us:{' '}
            <a className="phone" href={PHONE_TEL}>
              {PHONE}
            </a>
            . Or send the estimate request and we’ll follow up.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 28 }}>
            <a className="btn b-ink" href={PHONE_TEL}>
              <Icon name="phone" /> {PHONE}
            </a>
            <Link className="btn b-lineD" to="/#services">
              View lawn care services
            </Link>
          </div>
        </div>
        <EstimateForm />
      </section>
    </main>
  )
}
