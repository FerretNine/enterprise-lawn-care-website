import { Link } from 'react-router-dom'
import { BeforeAfter } from '../components/BeforeAfter'
import { EstimateForm } from '../components/EstimateForm'
import { FAQ } from '../components/FAQ'
import { Icon } from '../components/Icon'
import { ServiceMap } from '../components/ServiceMap'
import {
  ADDRESS_FULL,
  PAY_URL,
  PHONE,
  PHONE_TEL,
  TESTIMONIALS,
  TICKER_ITEMS,
} from '../lib/constants'

const LIGHT_BULBS = (() => {
  const pts = [
    [0, 10],
    [180, 60],
    [360, 10],
    [540, 60],
    [720, 10],
    [900, 60],
    [1080, 10],
    [1260, 60],
    [1440, 10],
  ]
  const nodes: { x: number; y: number; fill: string; key: string }[] = []
  for (let k = 0; k < pts.length - 1; k++) {
    for (let j = 1; j < 6; j++) {
      const t = j / 6
      const x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t
      const y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t
      nodes.push({
        x,
        y: y + 6,
        fill: j % 3 === 0 ? '#79D021' : '#FFD98A',
        key: `${k}-${j}`,
      })
    }
  }
  return nodes
})()

function Check() {
  return (
    <span className="ck" aria-hidden="true">
      <Icon name="check" strokeWidth={3} />
    </span>
  )
}

export function Home() {
  const featured = TESTIMONIALS.find((t) => 'featured' in t && t.featured)!
  const others = TESTIMONIALS.filter((t) => !('featured' in t && t.featured))

  return (
    <main>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="tex" aria-hidden="true" />
        <div className="vert" aria-hidden="true">
          Enterprise Lawn Care · One-stop lawn care solution
        </div>
        <div className="copy">
          <span className="tag hero-towns">
            <span>Grain Valley</span>
            <span>Odessa</span>
            <span>Oak Grove</span>
            <span>Blue Springs</span>
          </span>
          <h1 className="H" id="hero-heading">
            Sharp lines.
            <span className="l">Healthy lawns.</span>
            <span className="o">Zero hassle.</span>
          </h1>
          <p>
            We understand that achieving the perfect lawn requires time and dedication, and that’s
            where our team comes in. We’re committed to giving you that Starfleet approach to your
            lawn, so you can sit back and relax while we handle the hard work.
          </p>
          <div className="ctas">
            <a className="btn b-lime" href="#estimate">
              Request an Estimate <Icon name="arrow" strokeWidth={2.2} />
            </a>
            <a className="btn b-line" href={PHONE_TEL}>
              <Icon name="phone" />
              {PHONE}
            </a>
          </div>
        </div>
        <div className="hero-media" aria-hidden="true">
          <img className="ph1" src="/assets/gen/c3-hero.jpg" alt="" />
        </div>
        <div className="limeblk stripes" aria-hidden="true">
          <div className="t">
            <b>Pet- &amp; family-safe</b>
            <span>Fertilization we trust at home</span>
          </div>
        </div>
        <img
          className="ph2"
          src="/assets/gen/aerial-stripes.jpg"
          alt=""
          aria-hidden="true"
        />
      </section>

      <div className="ticker-wrap">
        <div className="ticker stripes" aria-label="Services">
          <div className="ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <section className="nums" aria-label="At a glance">
        <div className="nm">
          <b>04</b>
          <h4>Hometowns</h4>
          <p>Grain Valley, Odessa, Oak Grove &amp; Blue Springs.</p>
        </div>
        <div className="nm">
          <b>12</b>
          <h4>Services</h4>
          <p>From weekly mowing to holiday lights — one company.</p>
        </div>
        <div className="nm">
          <b>01</b>
          <h4>Call does it all</h4>
          <p>No more juggling multiple contractors.</p>
        </div>
        <div className="nm">
          <b>24/7</b>
          <h4>Online bill pay</h4>
          <p>
            Pay your invoice securely whenever it suits you via{' '}
            <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
              Yardbook
            </a>
            .
          </p>
        </div>
      </section>

      <section className="svc" id="services" aria-labelledby="services-heading">
        <div className="head">
          <h2 className="H" id="services-heading">
            One crew.
            <br />
            <span>Every service.</span>
          </h2>
          <p>
            At our company, we go above and beyond just mowing your lawn. We provide an all-inclusive
            lawn care service that covers everything you need to achieve a healthy and beautiful lawn.
            We provide lawn mowing packages or one-time mows, lawn maintenance (fertilization/weed
            prevention), landscaping, yard clean up, gutter cleaning and snow removal.
          </p>
        </div>
        <div className="sg">
          <article className="tA">
            <img src="/assets/real-striped-home.jpg" alt="Professionally striped residential lawn" />
            <div className="c">
              <span className="no">01</span>
              <h3>Lawn mowing</h3>
              <p>
                Residential mowing packages on your preferred days — or one-time mows when you need
                them. You’ll see our beautiful lawns throughout Grain Valley, Odessa, Oak Grove &amp;
                Blue Springs.
              </p>
            </div>
          </article>
          <article className="tB stripes">
            <span className="no">02</span>
            <h3>
              Fertilization &amp;
              <br />
              weed prevention
            </h3>
            <p>
              Safer fertilization — we utilize products that we trust for our pets and family. Not all
              fertilizers are safe, and you don’t want to track it into your home.
            </p>
            <span className="pet">
              <Icon name="paw" />
              Pet- &amp; family-safe
            </span>
            <Icon className="big" name="leaf" strokeWidth={1.4} />
          </article>
          <article className="tC">
            <img src="/assets/gen/service-wall.jpg" alt="" aria-hidden="true" />
            <div className="c">
              <span className="no">03</span>
              <h3>Landscaping</h3>
              <p>Beds, stone borders, retaining walls and front-yard makeovers.</p>
            </div>
          </article>
          <div className="bar3">
            <div>
              <Icon name="rake" strokeWidth={1.4} />
              <div>
                <small>04</small>
                <h4>Yard clean-up</h4>
                <p>Seasonal &amp; one-time resets</p>
              </div>
            </div>
            <div>
              <Icon name="gutter" strokeWidth={1.4} />
              <div>
                <small>05</small>
                <h4>Gutter cleaning</h4>
                <p>Protect your home’s drainage</p>
              </div>
            </div>
            <div>
              <Icon name="snow" strokeWidth={1.4} />
              <div>
                <small>06</small>
                <h4>Snow removal</h4>
                <p>Clear drives &amp; walks all winter</p>
              </div>
            </div>
          </div>
          <div className="tape">
            <b>À la carte</b>
            <span>Seeding</span>
            <span>Aeration</span>
            <span>Verticut</span>
            <span style={{ border: 0 }}>Tree &amp; Shrub Care</span>
            <a href="#estimate">
              Free estimate <Icon name="arrow" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </section>

      <section className="pk" id="packages" aria-labelledby="packages-heading">
        <div className="head">
          <h2 className="H" id="packages-heading">
            Choose
            <br />
            <span>your cut.</span>
          </h2>
          <p>
            Our one-stop worry-free solution keeps it simple: just pick one of our residential
            packages, select your preferred days for mowing, and we’ll take care of the rest. Every
            package is quoted to your property.
          </p>
        </div>

        <div className="tbl" aria-hidden="false">
          <div className="h0">What’s included</div>
          <div className="h">
            <small>Package 01</small>
            <h3>Mowing</h3>
            <p>Dependable cuts on your schedule.</p>
          </div>
          <div className="h f">
            <small>Package 02 · Most complete care</small>
            <h3>Mow + Maintain</h3>
            <p>Mowing plus a healthier, greener lawn.</p>
          </div>
          <div className="h">
            <small>Package 03</small>
            <h3>All-Inclusive</h3>
            <p>Your whole property, every season.</p>
          </div>

          <div className="r">Mowing on your preferred days</div>
          <div className="c">
            <Check />
          </div>
          <div className="c fcol">
            <Check />
          </div>
          <div className="c">
            <Check />
          </div>

          <div className="r st">Pet- &amp; family-safe fertilization</div>
          <div className="c st">
            <span className="dash" />
          </div>
          <div className="c st fcol">
            <Check />
          </div>
          <div className="c st">
            <Check />
          </div>

          <div className="r">Weed prevention</div>
          <div className="c">
            <span className="dash" />
          </div>
          <div className="c fcol">
            <Check />
          </div>
          <div className="c">
            <Check />
          </div>

          <div className="r st">Seeding · aeration · verticut</div>
          <div className="c st">
            <span className="add">Add-on</span>
          </div>
          <div className="c st fcol">
            <span className="add">Add-on</span>
          </div>
          <div className="c st">
            <span className="add">Add-on</span>
          </div>

          <div className="r">Yard clean-up &amp; gutter cleaning</div>
          <div className="c">
            <span className="add">Add-on</span>
          </div>
          <div className="c fcol">
            <span className="add">Add-on</span>
          </div>
          <div className="c">
            <Check />
          </div>

          <div className="r st">Tree &amp; shrub care</div>
          <div className="c st">
            <span className="dash" />
          </div>
          <div className="c st fcol">
            <span className="add">Add-on</span>
          </div>
          <div className="c st">
            <Check />
          </div>

          <div className="r">Snow removal</div>
          <div className="c">
            <span className="dash" />
          </div>
          <div className="c fcol">
            <span className="dash" />
          </div>
          <div className="c">
            <Check />
          </div>

          <div className="q note">Quoted to your property — contact us for a free estimate.</div>
          <div className="q">
            <a className="btn b-lineD" href="#estimate">
              Get a quote
            </a>
          </div>
          <div className="q fcol">
            <a className="btn b-lime" href="#estimate">
              Get a quote
            </a>
          </div>
          <div className="q">
            <a className="btn b-lineD" href="#estimate">
              Get a quote
            </a>
          </div>
        </div>

        <div className="pkg-mobile">
          {[
            {
              name: 'Mowing',
              label: 'Package 01',
              blurb: 'Dependable cuts on your schedule.',
              items: ['Mowing on your preferred days'],
            },
            {
              name: 'Mow + Maintain',
              label: 'Package 02 · Most complete care',
              blurb: 'Mowing plus a healthier, greener lawn.',
              featured: true,
              items: [
                'Mowing on your preferred days',
                'Pet- & family-safe fertilization',
                'Weed prevention',
              ],
            },
            {
              name: 'All-Inclusive',
              label: 'Package 03',
              blurb: 'Your whole property, every season.',
              items: [
                'Mowing on your preferred days',
                'Pet- & family-safe fertilization',
                'Weed prevention',
                'Yard clean-up & gutter cleaning',
                'Tree & shrub care',
                'Snow removal',
              ],
            },
          ].map((pkg) => (
            <article key={pkg.name} className={`pkg-card ${pkg.featured ? 'feat' : ''}`}>
              <small>{pkg.label}</small>
              <h3>{pkg.name}</h3>
              <p>{pkg.blurb}</p>
              <ul>
                {pkg.items.map((item) => (
                  <li key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
              <a className={`btn ${pkg.featured ? 'b-lime' : 'b-lineD'}`} href="#estimate">
                Get a quote
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="why stripes" id="about" aria-labelledby="about-heading">
        <span className="tag" style={{ color: 'var(--ink)' }}>
          Why Enterprise Lawn Care
        </span>
        <h2 className="H" id="about-heading">
          The Starfleet approach <span>to your lawn.</span>
        </h2>
        <p className="lead">
          At our company, we pride ourselves in putting ourselves in our customer’s shoes. We
          understand the frustration that comes with trying to maintain a beautiful lawn, which is why
          we’ve designed our services to make your life easier. Say goodbye to the hassle of lawn care
          and hello to the lawn of your dreams.
        </p>
        <div className="wy">
          <article>
            <b>01</b>
            <Icon name="paw" strokeWidth={1.4} />
            <h4>Healthy fertilization</h4>
            <p>
              Safer fertilization, unlike other providers that might be more economical. We utilize
              products that we trust for our pets and family.
            </p>
          </article>
          <article>
            <b>02</b>
            <Icon name="house" strokeWidth={1.4} />
            <h4>All-inclusive solutions</h4>
            <p>
              We go above and beyond just mowing your lawn. If you’re looking for more than just a
              basic mowing service, you’ve come to the right place!
            </p>
          </article>
          <article>
            <b>03</b>
            <Icon name="users" strokeWidth={1.4} />
            <h4>Top-notch service</h4>
            <p>
              When you choose our company for your lawn care needs, you can trust that our team is
              dedicated to providing the utmost professionalism and putting your needs first.
            </p>
          </article>
          <article>
            <b>04</b>
            <Icon name="shield" strokeWidth={1.4} />
            <h4>Guaranteed results</h4>
            <p>
              We take pride in our work and stand behind our services with a guarantee of excellence.
              We’ll do everything we can to ensure your lawn looks better than ever in no time.
            </p>
          </article>
        </div>
      </section>

      <section className="how" id="how-it-works" aria-labelledby="how-heading">
        <div className="head">
          <h2 className="H" id="how-heading">
            Three steps.
            <br />
            <span>Done.</span>
          </h2>
          <p>
            No more dealing with multiple contractors or stressing about scheduling. Our one-stop
            worry-free solution keeps it simple.
          </p>
        </div>
        <div className="zig">
          <article className="zg">
            <b>1</b>
            <small>Step one</small>
            <h4>Request an estimate</h4>
            <p>
              Call {PHONE} or send the form below with your address and needs. Give us a call for a
              free estimate.
            </p>
          </article>
          <article className="zg">
            <b>2</b>
            <small>Step two</small>
            <h4>Pick package &amp; days</h4>
            <p>Choose a residential package and select your preferred mowing days.</p>
          </article>
          <article className="zg">
            <b>3</b>
            <small>Step three</small>
            <h4>Sit back &amp; relax</h4>
            <p>We handle the hard work. Pay online whenever it’s convenient.</p>
          </article>
        </div>
      </section>

      <BeforeAfter
        beforeSrc="/assets/gen/before.jpg"
        afterSrc="/assets/gen/after-matched.jpg"
      />

      <div className="film" aria-label="Project gallery">
        <figure>
          <img src="/assets/real-project-3.jpg" alt="Landscaping bed refresh project" />
          <figcaption>Bed refresh</figcaption>
        </figure>
        <figure>
          <img src="/assets/real-odessa-sign.jpg" alt="Odessa entrance landscaping" />
          <figcaption>Odessa entrance</figcaption>
        </figure>
        <figure>
          <img src="/assets/real-project-4.jpg" alt="Stone border landscaping" />
          <figcaption>Stone border</figcaption>
        </figure>
        <figure>
          <img src="/assets/real-project-2.jpg" alt="Retaining wall project" />
          <figcaption>Retaining wall</figcaption>
        </figure>
        <figure>
          <img src="/assets/real-project-5.jpg" alt="Garden bed installation" />
          <figcaption>Bed install</figcaption>
        </figure>
      </div>

      <section className="tst" id="testimonials" aria-labelledby="testimonials-heading">
        <div>
          <span className="tag">Customer testimonials</span>
          <h2 className="H" id="testimonials-heading">
            Word around <span>the block.</span>
          </h2>
          <blockquote className="feat">
            <div className="qm" aria-hidden="true">
              “
            </div>
            <p>{featured.quote}</p>
            <div className="who">
              <em />
              <div>
                <b>{featured.name}</b>
                <br />
                <span>{'detail' in featured ? featured.detail : ''}</span>
              </div>
            </div>
          </blockquote>
        </div>
        <div className="qs">
          {others.map((t) => (
            <blockquote key={t.name} className={`qq ${'lime' in t && t.lime ? 'l' : ''}`}>
              <p>“{t.quote}”</p>
              <b>{t.name}</b>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="hol" id="holiday-preview" aria-labelledby="holiday-heading">
        <svg className="lights" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 10 L180 60 L360 10 L540 60 L720 10 L900 60 L1080 10 L1260 60 L1440 10"
            fill="none"
            stroke="#3a3b3e"
            strokeWidth="2"
          />
          {LIGHT_BULBS.map((b) => (
            <circle key={b.key} cx={b.x} cy={b.y} r="5" fill={b.fill} />
          ))}
        </svg>
        <div className="pic">
          <img
            src="/assets/gen/holiday.jpg"
            alt="Home decorated with professional holiday lighting"
          />
          <svg className="roof" viewBox="0 0 720 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 180 L360 0 L720 180" fill="none" stroke="#79D021" strokeWidth="6" />
          </svg>
        </div>
        <div>
          <span className="tag">Seasonal · Holiday lighting</span>
          <h2 className="H" id="holiday-heading">
            Light up
            <br />
            <span>the season.</span>
          </h2>
          <p>
            Professional, safe, and beautifully installed holiday lights that make your property shine
            all season long. From family homes to storefronts and commercial buildings, our team
            handles everything: design, installation, maintenance, and takedown.
          </p>
          <ul className="hl">
            <li>
              <Icon name="spark" /> Custom designs
            </li>
            <li>
              <Icon name="lights" /> Energy-efficient LEDs
            </li>
            <li>
              <Icon name="shield" /> Pro installation
            </li>
            <li>
              <Icon name="check" /> Maintenance
            </li>
            <li>
              <Icon name="house" /> Residential &amp; commercial
            </li>
            <li>
              <Icon name="calendar" /> Takedown &amp; storage
            </li>
          </ul>
          <Link className="btn b-lime" to="/holiday-lighting">
            Book holiday lighting <Icon name="arrow" strokeWidth={2.2} />
          </Link>
          <div className="ar">
            Serving Lee’s Summit, Blue Springs, Independence, Grain Valley, Oak Grove, Lone Jack,
            Pleasant Hill &amp; the greater Kansas City metro.
          </div>
        </div>
      </section>

      <section className="area" id="service-areas" aria-labelledby="areas-heading">
        <div className="l">
          <span className="tag" id="areas-heading">
            Service areas
          </span>
          <div className="towns">
            <div className="on">Blue Springs</div>
            <div>Grain Valley</div>
            <div>Oak Grove</div>
            <div>
              Odessa <small>Home base</small>
            </div>
          </div>
          <div className="hq">
            <Icon name="pin" />
            <div>
              <b style={{ color: '#fff' }}>Enterprise Lawn Care</b>
              <br />
              {ADDRESS_FULL}
            </div>
          </div>
        </div>
        <div className="map">
          <ServiceMap />
        </div>
      </section>

      <FAQ />

      <section className="conv stripes" id="estimate" aria-labelledby="estimate-heading">
        <div>
          <span className="tag" style={{ color: 'var(--ink)' }}>
            Request an estimate
          </span>
          <h2 className="H" id="estimate-heading">
            Let’s get your lawn <span>in line.</span>
          </h2>
          <p className="lead">
            Contact us today to get started and see the amazing results for yourself. Tell us about
            your property and what you need — we’ll put together your free estimate.
          </p>
          <a className="cl" href={PHONE_TEL}>
            <Icon name="phone" strokeWidth={2} />
            <div>
              <span>Rather talk? Call us</span>
              <b>{PHONE}</b>
            </div>
          </a>
        </div>
        <EstimateForm />
      </section>
    </main>
  )
}
