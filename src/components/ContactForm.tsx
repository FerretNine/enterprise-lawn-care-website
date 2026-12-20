import { useState } from 'react'
import type { FormEvent } from 'react'
import { PAY_URL, PHONE, PHONE_TEL } from '../lib/constants'

type FormState = {
  name: string
  email: string
  phone: string
  message: string
}

const INITIAL: FormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.email.trim() || !EMAIL_RE.test(form.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid phone number.'
    }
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
      <div className="cf success" role="status" aria-live="polite">
        <h3>Thank you for filling out the form.</h3>
        <p className="s">
          Thanks, {form.name.split(' ')[0] || 'there'}. We’ll follow up soon. Prefer to talk now?
          Call{' '}
          <a className="phone" href={PHONE_TEL}>
            {PHONE}
          </a>
          .
        </p>
        <p className="fine">
          Existing customer?{' '}
          <a href={PAY_URL} target="_blank" rel="noopener noreferrer">
            Pay your invoice online
          </a>
          .
        </p>
        <button
          type="button"
          className="reset-link"
          onClick={() => {
            setStatus('idle')
            setForm(INITIAL)
            setErrors({})
          }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <div className={`cf-field ${errors.name ? 'err' : ''}`}>
        <label className="sr-only" htmlFor="contact-name">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder="* Full Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        {errors.name ? <em>{errors.name}</em> : null}
      </div>
      <div className={`cf-field ${errors.email ? 'err' : ''}`}>
        <label className="sr-only" htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="* Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {errors.email ? <em>{errors.email}</em> : null}
      </div>
      <div className={`cf-field ${errors.phone ? 'err' : ''}`}>
        <label className="sr-only" htmlFor="contact-phone">
          Phone Number
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="* Phone Number"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        {errors.phone ? <em>{errors.phone}</em> : null}
      </div>
      <div className="cf-field">
        <label className="sr-only" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <button type="submit" className="cf-submit">
        SUBMIT
      </button>
    </form>
  )
}
