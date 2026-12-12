import { useId, useState } from 'react'
import { FAQS, PHONE, PHONE_TEL } from '../lib/constants'
import { Icon } from './Icon'

export function FAQ() {
  const [open, setOpen] = useState(0)
  const baseId = useId()
  const mid = Math.ceil(FAQS.length / 2)
  const cols = [FAQS.slice(0, mid), FAQS.slice(mid)]

  return (
    <section className="faq" id="faq" aria-labelledby="faq-heading">
      <div className="hd">
        <h2 className="H" id="faq-heading">
          Got <span>questions?</span>
        </h2>
        <a className="btn b-ink" href={PHONE_TEL}>
          <Icon name="phone" />
          {PHONE}
        </a>
      </div>
      {cols.map((col, ci) => (
        <div key={ci} className="faq-col">
          {col.map((item, i) => {
            const idx = ci === 0 ? i : mid + i
            const isOpen = open === idx
            const panelId = `${baseId}-panel-${idx}`
            const btnId = `${baseId}-btn-${idx}`
            return (
              <div className={`fq ${isOpen ? 'open' : ''}`} key={item.q}>
                <small>Q.{String(idx + 1).padStart(2, '0')}</small>
                <h4>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                  >
                    {item.q}
                  </button>
                </h4>
                <button
                  type="button"
                  className="fq-toggle"
                  aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : idx)}
                >
                  <Icon name={isOpen ? 'minus' : 'plus'} strokeWidth={2.4} />
                </button>
                <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                  {isOpen ? <p>{item.a}</p> : null}
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </section>
  )
}
