type FormType = 'contact' | 'estimate' | 'holiday-estimate'

type GalleryItem = { src: string; alt: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function digits(value: string) {
  return value.replace(/\D/g, '')
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || 'there'
}

async function postForm(
  apiUrl: string,
  payload: Record<string, unknown>,
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || 'Something went wrong. Please try again.' }
  }
  return { ok: true }
}

function previewMessage(phone: string, phoneTel: string) {
  return `Form submissions aren’t connected in this preview yet. Please call <a class="phone" href="${phoneTel}">${phone}</a> and we’ll help you right away.`
}

/* ---------- Header / mobile nav ---------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-site-header]')
  if (!header) return

  const menuBtn = header.querySelector<HTMLButtonElement>('[data-menu-btn]')
  const mobileNav = header.querySelector<HTMLElement>('[data-mobile-nav]')
  const drop = header.querySelector<HTMLElement>('[data-nav-drop]')
  const dropBtn = header.querySelector<HTMLButtonElement>('[data-nav-drop-btn]')
  const dropMenu = header.querySelector<HTMLElement>('[data-nav-drop-menu]')
  const mobileDrop = header.querySelector<HTMLElement>('[data-mobile-drop]')
  const mobileDropBtn = header.querySelector<HTMLButtonElement>('[data-mobile-drop-btn]')
  const mobileSub = header.querySelector<HTMLElement>('[data-mobile-sub]')

  let ignoreClick = false
  let closeTimer: number | null = null

  const setMobileOpen = (open: boolean) => {
    if (!menuBtn || !mobileNav) return
    menuBtn.setAttribute('aria-expanded', String(open))
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    mobileNav.hidden = !open
    mobileNav.classList.toggle('open', open)
    document.body.style.overflow = open ? 'hidden' : ''
  }

  const setDeskServices = (open: boolean) => {
    if (!drop || !dropBtn || !dropMenu) return
    drop.classList.toggle('open', open)
    dropBtn.setAttribute('aria-expanded', String(open))
    dropMenu.hidden = !open
  }

  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true'
    setMobileOpen(open)
  })

  header.querySelectorAll('[data-mobile-link]').forEach((el) => {
    el.addEventListener('click', () => setMobileOpen(false))
  })

  mobileDropBtn?.addEventListener('click', () => {
    const open = mobileDropBtn.getAttribute('aria-expanded') !== 'true'
    mobileDropBtn.setAttribute('aria-expanded', String(open))
    mobileDrop?.classList.toggle('open', open)
    if (mobileSub) mobileSub.hidden = !open
  })

  const clearClose = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer)
      closeTimer = null
    }
  }

  const openServices = () => {
    clearClose()
    setDeskServices(true)
  }

  const openFromPointer = () => {
    openServices()
    ignoreClick = true
  }

  const scheduleClose = () => {
    clearClose()
    ignoreClick = false
    closeTimer = window.setTimeout(() => setDeskServices(false), 140)
  }

  drop?.addEventListener('mouseenter', openFromPointer)
  drop?.addEventListener('mouseleave', scheduleClose)
  dropMenu?.addEventListener('mouseenter', openServices)
  dropMenu?.addEventListener('mouseleave', scheduleClose)

  dropBtn?.addEventListener('click', () => {
    if (ignoreClick) {
      ignoreClick = false
      return
    }
    clearClose()
    const open = dropBtn.getAttribute('aria-expanded') !== 'true'
    setDeskServices(open)
  })

  dropMenu?.querySelectorAll('[data-nav-drop-item]').forEach((el) => {
    el.addEventListener('click', () => setDeskServices(false))
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dropBtn?.getAttribute('aria-expanded') === 'true') {
        e.preventDefault()
        setDeskServices(false)
        dropBtn.focus()
      }
      if (menuBtn?.getAttribute('aria-expanded') === 'true') {
        setMobileOpen(false)
      }
    }
  })

  document.addEventListener('mousedown', (e) => {
    if (drop && !drop.contains(e.target as Node)) setDeskServices(false)
  })
}

/* ---------- FAQ ---------- */
function initFaq() {
  const root = document.querySelector('[data-faq]')
  if (!root) return
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-faq-item]'))

  const setOpen = (target: HTMLElement | null) => {
    items.forEach((item) => {
      const open = item === target
      item.classList.toggle('open', open)
      const panel = item.querySelector<HTMLElement>('[role="region"]')
      const triggers = item.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]')
      if (panel) panel.hidden = !open
      triggers.forEach((btn) => {
        btn.setAttribute('aria-expanded', String(open))
        if (btn.classList.contains('fq-toggle')) {
          btn.setAttribute('aria-label', open ? 'Collapse answer' : 'Expand answer')
        }
      })
    })
  }

  items.forEach((item) => {
    item.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open')
        setOpen(isOpen ? null : item)
      })
    })
  })
}

/* ---------- Before / after ---------- */
function initBeforeAfter() {
  document.querySelectorAll<HTMLElement>('[data-before-after]').forEach((section) => {
    const frame = section.querySelector<HTMLElement>('[data-ba-frame]')
    const after = section.querySelector<HTMLElement>('[data-ba-after]')
    const line = section.querySelector<SVGPathElement>('[data-ba-line]')
    const knob = section.querySelector<HTMLButtonElement>('[data-ba-knob]')
    if (!frame || !after || !line || !knob) return

    let pos = 58
    let dragging = false
    let axis: 'h' | 'v' | null = null
    let start: { x: number; y: number } | null = null

    const apply = (next: number) => {
      pos = Math.min(92, Math.max(8, next))
      const top = pos
      const bottom = Math.max(8, pos - 12)
      after.style.clipPath = `polygon(${top}% 0, 100% 0, 100% 100%, ${bottom}% 100%)`
      line.setAttribute('d', `M${top} 0 L${bottom} 100`)
      knob.style.left = `${(top + bottom) / 2}%`
      knob.setAttribute('aria-valuenow', String(Math.round(pos)))
    }

    const fromClientX = (clientX: number) => {
      const rect = frame.getBoundingClientRect()
      apply(((clientX - rect.left) / rect.width) * 100)
    }

    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      axis = null
      start = { x: e.clientX, y: e.clientY }
      ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging || !start) return
      if (axis === null) {
        const dx = Math.abs(e.clientX - start.x)
        const dy = Math.abs(e.clientY - start.y)
        if (dx < 8 && dy < 8) return
        axis = dx > dy ? 'h' : 'v'
        if (axis === 'v') {
          dragging = false
          return
        }
        fromClientX(start.x)
      }
      if (axis !== 'h') return
      e.preventDefault()
      fromClientX(e.clientX)
    }

    const onPointerUp = () => {
      dragging = false
      axis = null
      start = null
    }

    frame.addEventListener('pointerdown', onPointerDown)
    frame.addEventListener('pointermove', onPointerMove)
    frame.addEventListener('pointerup', onPointerUp)
    frame.addEventListener('pointercancel', onPointerUp)

    knob.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        apply(pos - 3)
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        apply(pos + 3)
      }
    })
  })
}

/* ---------- Lightbox / gallery ---------- */
function initGalleries() {
  document.querySelectorAll<HTMLElement>('[data-our-work]').forEach((root) => {
    let items: GalleryItem[] = []
    try {
      items = JSON.parse(root.dataset.gallery || '[]') as GalleryItem[]
    } catch {
      items = []
    }
    if (!items.length) return

    const lightbox = root.querySelector<HTMLElement>('[data-lightbox]')
    const img = root.querySelector<HTMLImageElement>('[data-lightbox-img]')
    const cap = root.querySelector<HTMLElement>('[data-lightbox-cap]')
    const inner = root.querySelector<HTMLElement>('[data-lightbox-inner]')
    const closeBtn = root.querySelector<HTMLButtonElement>('[data-lightbox-close]')
    if (!lightbox || !img || !cap || !inner || !closeBtn) return

    let index = 0
    let lastFocus: HTMLElement | null = null
    let touchStartX: number | null = null
    let prevOverflow = ''

    const show = (i: number) => {
      index = (i + items.length) % items.length
      const item = items[index]
      img.src = item.src
      img.alt = item.alt
      cap.textContent = `${index + 1} / ${items.length} · ${item.alt}`
      lightbox.setAttribute('aria-label', item.alt)
    }

    const open = (i: number) => {
      lastFocus = document.activeElement as HTMLElement | null
      prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      lightbox.hidden = false
      show(i)
      closeBtn.focus()
    }

    const close = () => {
      lightbox.hidden = true
      document.body.style.overflow = prevOverflow
      lastFocus?.focus()
    }

    root.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]').forEach((btn) => {
      btn.addEventListener('click', () => open(Number(btn.dataset.lightboxOpen || 0)))
    })

    closeBtn.addEventListener('click', close)
    lightbox.addEventListener('click', close)
    inner.addEventListener('click', (e) => e.stopPropagation())
    root.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1))
    root.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1))

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        show(index - 1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        show(index + 1)
      }
    })

    inner.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? null
    })
    inner.addEventListener('touchend', (e) => {
      if (touchStartX === null) return
      const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX
      touchStartX = null
      if (Math.abs(dx) < 48) return
      if (dx > 0) show(index - 1)
      else show(index + 1)
    })
  })
}

/* ---------- Contact form (.cf) ---------- */
function initContactForms() {
  document.querySelectorAll<HTMLElement>('[data-contact-form]').forEach((root) => {
    const panel = root.querySelector<HTMLFormElement>('[data-form-panel]')
    const success = root.querySelector<HTMLElement>('[data-form-success]')
    const successCopy = root.querySelector<HTMLElement>('[data-success-copy]')
    const apiError = root.querySelector<HTMLElement>('[data-api-error]')
    const submitBtn = root.querySelector<HTMLButtonElement>('[data-submit]')
    const submitLabel = root.querySelector<HTMLElement>('[data-submit-label]')
    const honeypot = root.querySelector<HTMLInputElement>('[data-honeypot]')
    if (!panel || !success || !submitBtn || !submitLabel) return

    const apiUrl = (root.dataset.apiUrl || '').trim()
    const phone = root.dataset.phone || '816-263-7965'
    const phoneTel = root.dataset.phoneTel || 'tel:816-263-7965'

    const field = (name: string) => root.querySelector<HTMLElement>(`[data-field="${name}"]`)
    const input = (name: string) =>
      root.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[data-field="${name}"] input, [data-field="${name}"] textarea`,
      )

    const setError = (name: string, message: string) => {
      const wrap = field(name)
      if (!wrap) return
      wrap.classList.toggle('err', Boolean(message))
      const em = wrap.querySelector('[data-error]')
      if (em) em.textContent = message
    }

    const clearErrors = () => {
      ;['name', 'email', 'phone', 'message'].forEach((n) => setError(n, ''))
      if (apiError) {
        apiError.hidden = true
        apiError.textContent = ''
      }
    }

    const validate = () => {
      clearErrors()
      let ok = true
      const name = input('name')?.value.trim() || ''
      const email = input('email')?.value.trim() || ''
      const phoneVal = input('phone')?.value.trim() || ''
      if (!name) {
        setError('name', 'Please enter your full name.')
        ok = false
      }
      if (!email || !EMAIL_RE.test(email)) {
        setError('email', 'Enter a valid email address.')
        ok = false
      }
      if (!phoneVal || digits(phoneVal).length < 10) {
        setError('phone', 'Enter a valid phone number.')
        ok = false
      }
      return ok
    }

    const resetForm = () => {
      panel.reset()
      panel.hidden = false
      success.hidden = true
      clearErrors()
      submitBtn.disabled = false
      submitLabel.textContent = 'SUBMIT'
    }

    root.querySelector('[data-form-reset]')?.addEventListener('click', resetForm)

    panel.addEventListener('submit', async (e) => {
      e.preventDefault()
      if (!validate()) return

      const name = input('name')?.value.trim() || ''
      const email = input('email')?.value.trim() || ''
      const phoneVal = input('phone')?.value.trim() || ''
      const message = input('message')?.value.trim() || ''
      const website = honeypot?.value || ''

      if (!apiUrl) {
        if (apiError) {
          apiError.hidden = false
          apiError.innerHTML = previewMessage(phone, phoneTel)
        }
        return
      }

      submitBtn.disabled = true
      submitLabel.textContent = 'SENDING…'

      try {
        const result = await postForm(apiUrl, {
          formType: 'contact' satisfies FormType,
          name,
          email,
          phone: phoneVal,
          message,
          page: root.dataset.pagePath || '/',
          website,
        })
        if (!result.ok) throw new Error(result.error)
        panel.hidden = true
        success.hidden = false
        if (successCopy) {
          successCopy.innerHTML = `Thanks, ${firstName(name)}. We’ll follow up soon. Prefer to talk now? Call <a class="phone" href="${phoneTel}">${phone}</a>.`
        }
      } catch (err) {
        if (apiError) {
          apiError.hidden = false
          apiError.innerHTML = `${err instanceof Error ? err.message : 'Something went wrong.'} You can also call <a class="phone" href="${phoneTel}">${phone}</a>.`
        }
      } finally {
        submitBtn.disabled = false
        submitLabel.textContent = 'SUBMIT'
      }
    })
  })
}

/* ---------- Estimate forms (.fm) ---------- */
function initEstimateForms() {
  document.querySelectorAll<HTMLElement>('[data-site-form]').forEach((root) => {
    const panel = root.querySelector<HTMLFormElement>('[data-form-panel]')
    const success = root.querySelector<HTMLElement>('[data-form-success]')
    const successCopy = root.querySelector<HTMLElement>('[data-success-copy]')
    const typeInput = root.querySelector<HTMLInputElement>('[data-form-type-input]')
    const apiError = root.querySelector<HTMLElement>('[data-api-error]')
    const submitBtn = root.querySelector<HTMLButtonElement>('[data-submit]')
    const submitLabel = root.querySelector<HTMLElement>('[data-submit-label]')
    const honeypot = root.querySelector<HTMLInputElement>('[data-honeypot]')
    if (!panel || !success || !typeInput || !submitBtn || !submitLabel) return

    const apiUrl = (root.dataset.apiUrl || '').trim()
    const phone = root.dataset.phone || '816-263-7965'
    const phoneTel = root.dataset.phoneTel || 'tel:816-263-7965'
    let defaultServices: string[] = []
    try {
      defaultServices = JSON.parse(root.dataset.defaultServices || '[]') as string[]
    } catch {
      defaultServices = []
    }

    const field = (name: string) => root.querySelector<HTMLElement>(`[data-field="${name}"]`)
    const input = (name: string) =>
      root.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[data-field="${name}"] input, [data-field="${name}"] textarea`,
      )

    const setError = (name: string, message: string) => {
      const wrap = field(name)
      if (!wrap) return
      wrap.classList.toggle('err', Boolean(message))
      const em = wrap.querySelector('[data-error]')
      if (em) em.textContent = message
    }

    const clearErrors = () => {
      ;['name', 'email', 'phone', 'address', 'services', 'message'].forEach((n) => setError(n, ''))
      if (apiError) {
        apiError.hidden = true
        apiError.textContent = ''
      }
    }

    const selectedServices = () =>
      Array.from(root.querySelectorAll<HTMLButtonElement>('[data-service].on')).map(
        (btn) => btn.dataset.service || btn.textContent || '',
      )

    const setServices = (services: string[]) => {
      root.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
        const on = services.includes(btn.dataset.service || '')
        btn.classList.toggle('on', on)
        btn.setAttribute('aria-pressed', String(on))
      })
    }

    root.querySelectorAll<HTMLButtonElement>('[data-service]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('on')
        btn.setAttribute('aria-pressed', String(btn.classList.contains('on')))
        setError('services', '')
      })
    })

    const validate = () => {
      clearErrors()
      let ok = true
      const name = input('name')?.value.trim() || ''
      const email = input('email')?.value.trim() || ''
      const phoneVal = input('phone')?.value.trim() || ''
      const address = input('address')?.value.trim() || ''
      const services = selectedServices()

      if (!name) {
        setError('name', 'Please enter your name.')
        ok = false
      }
      if (!email && digits(phoneVal).length < 10) {
        setError('phone', 'Enter an email or a valid phone number.')
        ok = false
      } else {
        if (email && !EMAIL_RE.test(email)) {
          setError('email', 'Enter a valid email address.')
          ok = false
        }
        if (phoneVal && digits(phoneVal).length > 0 && digits(phoneVal).length < 10) {
          setError('phone', 'Enter a valid phone number.')
          ok = false
        }
      }
      if (!address || address.length < 5) {
        setError('address', 'Enter your property address.')
        ok = false
      }
      if (services.length === 0) {
        setError('services', 'Select at least one service.')
        ok = false
      }
      return ok
    }

    const resetForm = () => {
      panel.reset()
      panel.hidden = false
      success.hidden = true
      setServices(defaultServices)
      clearErrors()
      submitBtn.disabled = false
      submitLabel.textContent = 'Send my request'
    }

    root.querySelector('[data-form-reset]')?.addEventListener('click', resetForm)

    panel.addEventListener('submit', async (e) => {
      e.preventDefault()
      const mode = (typeInput.value || root.dataset.formType || 'estimate') as FormType
      if (!validate()) return

      const name = input('name')?.value.trim() || ''
      const email = input('email')?.value.trim() || ''
      const phoneVal = input('phone')?.value.trim() || ''
      const address = input('address')?.value.trim() || ''
      const message = input('message')?.value.trim() || ''
      const services = selectedServices()
      const website = honeypot?.value || ''

      if (!apiUrl) {
        if (apiError) {
          apiError.hidden = false
          apiError.innerHTML = previewMessage(phone, phoneTel)
        }
        return
      }

      submitBtn.disabled = true
      submitLabel.textContent = 'Sending…'

      try {
        const result = await postForm(apiUrl, {
          formType: mode,
          name,
          email,
          phone: phoneVal,
          address,
          services,
          message,
          details: message,
          page: root.dataset.pagePath || '/',
          website,
        })
        if (!result.ok) throw new Error(result.error)
        panel.hidden = true
        success.hidden = false
        if (successCopy) {
          successCopy.innerHTML = `Thanks, ${firstName(name)}. We’ll follow up soon about your estimate${address ? ` for ${address}` : ''}. Prefer to talk now? Call <a class="phone" href="${phoneTel}">${phone}</a>.`
        }
      } catch (err) {
        if (apiError) {
          apiError.hidden = false
          apiError.innerHTML = `${err instanceof Error ? err.message : 'Something went wrong.'} You can also call <a class="phone" href="${phoneTel}">${phone}</a>.`
        }
      } finally {
        submitBtn.disabled = false
        submitLabel.textContent = 'Send my request'
      }
    })
  })
}

function init() {
  initHeader()
  initFaq()
  initBeforeAfter()
  initGalleries()
  initContactForms()
  initEstimateForms()
}

init()
