import { useState } from 'react'
import type { FormEvent } from 'react'
import { PAY_URL, PHONE, PHONE_TEL, SERVICES } from '../lib/constants'
import { Icon } from './Icon'

type FormState = {
  name: string
  phone: string
  address: string
  services: string[]
  details: string
}

const INITIAL: FormState = {
  name: '',
  phone: '',
  address: '',
  services: ['Mowing', 'Fertilization'],
  details: '',
}

export function EstimateForm() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const toggleService = (svc: string) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(svc)
        ? f.services.filter((s) => s !== svc)
        : [...f.services, svc],
    }))
  }

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid phone number.'
    }
    if (!form.address.trim() || form.address.trim().length < 5) {
      next.address = 'Enter your property address.'
    }
    if (form.services.length === 0) next.services = 'Select at least one service.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="fm success" role="status" aria-live="polite">
        <h3>Request received</h3>
        <p className="s">
          Thanks, {form.name.split(' ')[0] || 'there'}. We’ll follow up soon about your estimate for{' '}
          {form.address}. Prefer to talk now? Call{' '}
          <a className="phone" href={PHONE_TEL}>
            {PHONE}
          </a>
          .
        </p>
        <a className="btn b-lime" href={PHONE_TEL}>
          <Icon name="phone" /> Call <span className="phone">{PHONE}</span>
        </a>
        <p className="fine">
          Existing customer?{' '}
          <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
            Pay your invoice online
          </a>
          .
        </p>
        <button type="button" className="reset-link" onClick={() => { setStatus('idle'); setForm(INITIAL) }}>
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form className="fm" onSubmit={onSubmit} noValidate>
      <h3>Estimate request</h3>
      <p className="s">Takes about a minute.</p>
      <div className="g2">
        <div className={`in ${errors.name ? 'err' : ''}`}>
          <label htmlFor="est-name">Name</label>
          <input
            id="est-name"
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name ? <em>{errors.name}</em> : null}
        </div>
        <div className={`in ${errors.phone ? 'err' : ''}`}>
          <label htmlFor="est-phone">Phone</label>
          <input
            id="est-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(816) 555-0123"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone ? <em>{errors.phone}</em> : null}
        </div>
        <div className={`in full ${errors.address ? 'err' : ''}`}>
          <label htmlFor="est-address">Property address</label>
          <input
            id="est-address"
            name="address"
            autoComplete="street-address"
            placeholder="Street, city, ZIP"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
          {errors.address ? <em>{errors.address}</em> : null}
        </div>
        <div className={`full ${errors.services ? 'err' : ''}`}>
          <span className="svc-label" id="est-services-label">
            Services
          </span>
          <div className="pills" role="group" aria-labelledby="est-services-label">
            {SERVICES.map((svc) => {
              const on = form.services.includes(svc)
              return (
                <button
                  key={svc}
                  type="button"
                  className={on ? 'on' : undefined}
                  aria-pressed={on}
                  onClick={() => toggleService(svc)}
                >
                  {svc}
                </button>
              )
            })}
          </div>
          {errors.services ? <em className="pill-err">{errors.services}</em> : null}
        </div>
        <div className="in full">
          <label htmlFor="est-details">Details</label>
          <textarea
            id="est-details"
            name="details"
            rows={3}
            placeholder="Lot size, goals, timing…"
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
          />
        </div>
      </div>
      <button type="submit" className="btn b-lime submit">
        Send my request <Icon name="arrow" strokeWidth={2.2} />
      </button>
      <p className="fine">
        Existing customer?{' '}
        <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
          Pay your invoice online
        </a>
        .
      </p>
    </form>
  )
}
