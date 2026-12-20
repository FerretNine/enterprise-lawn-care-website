import { useEffect } from 'react'
import { EstimateForm } from '../components/EstimateForm'
import { Icon } from '../components/Icon'
import { CORE_TOWNS_LIST, PHONE, PHONE_TEL } from '../lib/constants'

const TITLE = `Request an Estimate | Enterprise Lawn Care — ${CORE_TOWNS_LIST}, MO`
const DESCRIPTION = `Request a free lawn care estimate from Enterprise Lawn Care serving ${CORE_TOWNS_LIST}, MO.`

export function EstimatePage() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = TITLE
    let meta = document.querySelector('meta[name="description"]')
    const prevDescription = meta?.getAttribute('content') ?? null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', DESCRIPTION)
    return () => {
      document.title = prevTitle
      if (meta && prevDescription !== null) meta.setAttribute('content', prevDescription)
    }
  }, [])

  return (
    <main>
      <section className="conv stripes estimate-page" aria-labelledby="estimate-heading">
        <div>
          <span className="tag" style={{ color: 'var(--ink)' }}>
            Request an estimate
          </span>
          <h1 className="H" id="estimate-heading">
            Let’s get your lawn <span>in line.</span>
          </h1>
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
