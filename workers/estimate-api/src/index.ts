/**
 * Enterprise Lawn Care — estimate / contact API (Resend).
 *
 * Accepts POST /api/estimate, POST /api/contact, and POST / (aliases).
 * formType: "contact" | "estimate" | "holiday-estimate"
 */

export interface Env {
  RESEND_API_KEY: string
  ESTIMATE_TO_EMAIL: string
  ESTIMATE_FROM_EMAIL: string
  ALLOWED_ORIGINS: string
}

type FormType = 'contact' | 'estimate' | 'holiday-estimate'

type Payload = {
  formType?: string
  name?: string
  email?: string
  phone?: string
  address?: string
  services?: string[] | string
  message?: string
  details?: string
  page?: string
  website?: string
}

const FORM_LABELS: Record<FormType, string> = {
  contact: 'General Contact',
  estimate: 'Lawn Care Estimate Request',
  'holiday-estimate': 'Holiday Lighting Estimate Request',
}

function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  })
}

function parseAllowed(raw: string | undefined): string[] {
  return (raw || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function originAllowed(origin: string | null, allowed: string[]): boolean {
  if (!origin) return false
  for (const rule of allowed) {
    if (rule === origin) return true
    if (rule === '*.pages.dev' && /^https:\/\/[a-z0-9-]+\.pages\.dev$/i.test(origin)) return true
    if (rule === '*.onrender.com' && /^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(origin)) return true
    // Also allow subdomain wildcards like https://*.pages.dev
    if (rule.startsWith('https://*.') || rule.startsWith('http://*.')) {
      const suffix = rule.replace(/^https?:\/\/\*/, '')
      try {
        const u = new URL(origin)
        if (u.hostname.endsWith(suffix.replace(/^\./, '')) || u.hostname.endsWith(suffix.slice(1))) {
          return true
        }
        if (origin.endsWith(suffix) || u.host.endsWith(suffix.replace(/^\./, ''))) return true
      } catch {
        /* ignore */
      }
    }
  }
  return false
}

function corsHeaders(origin: string | null, allowed: string[]): HeadersInit {
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  }
  if (origin && originAllowed(origin, allowed)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Vary'] = 'Origin'
  }
  return headers
}

function normalizeFormType(raw: string | undefined, path: string): FormType | null {
  const v = (raw || '').trim().toLowerCase()
  if (v === 'contact' || v === 'estimate' || v === 'holiday-estimate') return v
  if (path.includes('/contact')) return 'contact'
  if (path.includes('/estimate')) return 'estimate'
  return null
}

function asServices(value: string[] | string | undefined): string[] {
  if (Array.isArray(value)) return value.map(String).map((s) => s.trim()).filter(Boolean)
  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map((s) => s.trim()).filter(Boolean)
  }
  return []
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildEmail(formType: FormType, body: Payload) {
  const label = FORM_LABELS[formType]
  const name = (body.name || '').trim()
  const email = (body.email || '').trim()
  const phone = (body.phone || '').trim()
  const address = (body.address || '').trim()
  const message = (body.message || body.details || '').trim()
  const services = asServices(body.services)
  const page = (body.page || '').trim() || '/'

  const subject = `[ELC] ${label} — ${name || 'Website visitor'}`

  const rows: [string, string][] = [
    ['Type', label],
    ['Name', name],
    ['Email', email || '—'],
    ['Phone', phone || '—'],
  ]
  if (formType !== 'contact') {
    rows.push(['Property address', address || '—'])
    rows.push(['Services', services.length ? services.join(', ') : '—'])
  }
  rows.push([formType === 'contact' ? 'Message' : 'Details', message || '—'])
  rows.push(['Submitted from', page])

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#58595B;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#1B1C1E;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join('')

  const html = `<!doctype html><html><body style="font-family:DM Sans,Segoe UI,sans-serif;background:#f3f4f1;padding:24px">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e5e6e3">
    <div style="background:#1B1C1E;color:#fff;padding:18px 20px">
      <div style="font-family:Barlow Condensed,Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em;font-size:14px;color:#79D021">Enterprise Lawn Care</div>
      <h1 style="margin:6px 0 0;font-size:22px;font-family:Barlow Condensed,Arial,sans-serif;text-transform:uppercase">${escapeHtml(label)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.45">${htmlRows}</table>
  </div>
</body></html>`

  return { subject, text, html, email, name }
}

function validate(formType: FormType, body: Payload): string | null {
  const name = (body.name || '').trim()
  const email = (body.email || '').trim()
  const phone = (body.phone || '').trim()
  const address = (body.address || '').trim()
  const message = (body.message || body.details || '').trim()
  const services = asServices(body.services)
  const phoneDigits = phone.replace(/\D/g, '')

  if (!name) return 'Name is required.'
  if (!email && phoneDigits.length < 10) return 'Email or a valid phone number is required.'
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Email address is invalid.'
  if (phone && phoneDigits.length > 0 && phoneDigits.length < 10) return 'Phone number is invalid.'

  if (formType === 'contact') {
    // Homepage contact form requires name + email + phone; message is optional.
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'A valid email address is required.'
    if (phoneDigits.length < 10) return 'A valid phone number is required.'
  } else {
    if (!address || address.length < 5) return 'Property address is required.'
    if (services.length === 0 && !message) return 'Select at least one service or add details.'
  }
  return null
}

async function handlePost(request: Request, env: Env, path: string, cors: HeadersInit) {
  let body: Payload
  try {
    body = (await request.json()) as Payload
  } catch {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400, cors)
  }

  // Honeypot — silent success
  if ((body.website || '').trim()) {
    return json({ ok: true }, 200, cors)
  }

  const formType = normalizeFormType(body.formType, path)
  if (!formType) {
    return json(
      { ok: false, error: 'Invalid formType. Use contact, estimate, or holiday-estimate.' },
      400,
      cors,
    )
  }

  const err = validate(formType, body)
  if (err) return json({ ok: false, error: err }, 400, cors)

  const toEmails = parseAllowed(env.ESTIMATE_TO_EMAIL)
  if (!env.RESEND_API_KEY || toEmails.length === 0 || !env.ESTIMATE_FROM_EMAIL) {
    return json({ ok: false, error: 'Server email configuration is incomplete.' }, 500, cors)
  }

  const built = buildEmail(formType, body)
  const payload: Record<string, unknown> = {
    from: env.ESTIMATE_FROM_EMAIL,
    to: toEmails,
    subject: built.subject,
    html: built.html,
    text: built.text,
  }
  if (built.email) payload.reply_to = built.email

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    console.error('Resend error', res.status, detail)
    return json({ ok: false, error: 'Failed to send email. Please try again or call us.' }, 500, cors)
  }

  return json({ ok: true }, 200, cors)
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const path = url.pathname.replace(/\/$/, '') || '/'
    const allowed = parseAllowed(env.ALLOWED_ORIGINS)
    const origin = request.headers.get('Origin')
    const cors = corsHeaders(origin, allowed)

    const isApiPath =
      path === '/' ||
      path === '/api/estimate' ||
      path === '/api/contact' ||
      path.endsWith('/api/estimate') ||
      path.endsWith('/api/contact')

    if (request.method === 'OPTIONS' && isApiPath) {
      if (origin && !originAllowed(origin, allowed)) {
        return json({ ok: false, error: 'Origin not allowed.' }, 403, cors)
      }
      return new Response(null, { status: 204, headers: cors })
    }

    if (request.method === 'POST' && isApiPath) {
      if (origin && !originAllowed(origin, allowed)) {
        return json({ ok: false, error: 'Origin not allowed.' }, 403, cors)
      }
      // Same-origin / non-browser clients without Origin are allowed when configured
      // callers are trusted; browser form posts always send Origin.
      try {
        return await handlePost(request, env, path, cors)
      } catch (e) {
        console.error(e)
        return json({ ok: false, error: 'Unexpected server error.' }, 500, cors)
      }
    }

    if (request.method === 'GET' && path === '/') {
      return json({ ok: true, service: 'enterprise-lawn-care-estimate-api' }, 200, cors)
    }

    return json({ ok: false, error: 'Not found.' }, 404, cors)
  },
}
