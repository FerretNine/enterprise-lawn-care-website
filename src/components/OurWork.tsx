import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { GalleryCategory, GalleryItem } from '../data/gallery'
import { GALLERY_BY_CATEGORY } from '../data/gallery'
import { Icon } from './Icon'

const TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'lawns', label: 'Lawns' },
  { id: 'holiday', label: 'Holiday Lights' },
]

type OurWorkProps = {
  /** Default category tab */
  defaultCategory?: GalleryCategory
  /** When true, only show the given category (no tabs) */
  lockedCategory?: GalleryCategory
  headingId?: string
  className?: string
}

export function OurWork({
  defaultCategory = 'lawns',
  lockedCategory,
  headingId = 'our-work-heading',
  className = '',
}: OurWorkProps) {
  const [category, setCategory] = useState<GalleryCategory>(
    lockedCategory ?? defaultCategory,
  )
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastFocusRef = useRef<HTMLElement | null>(null)
  const tablistId = useId()

  const items = GALLERY_BY_CATEGORY[lockedCategory ?? category]

  const openLightbox = (index: number) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null
    setLightboxIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    lastFocusRef.current?.focus()
  }, [])

  const showPrev = useCallback(() => {
    setLightboxIndex((i) => {
      if (i === null || items.length === 0) return i
      return (i - 1 + items.length) % items.length
    })
  }, [items.length])

  const showNext = useCallback(() => {
    setLightboxIndex((i) => {
      if (i === null || items.length === 0) return i
      return (i + 1) % items.length
    })
  }, [items.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeLightbox()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        showPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        showNext()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeBtnRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxIndex, closeLightbox, showPrev, showNext])

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 48) return
    if (dx > 0) showPrev()
    else showNext()
  }

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? (items[lightboxIndex] ?? null) : null

  return (
    <section
      className={`our-work ${className}`.trim()}
      id="our-work"
      aria-labelledby={headingId}
    >
      <div className="our-work-head">
        <span className="tag">Project gallery</span>
        <h2 className="H" id={headingId}>
          Our <span>Work</span>
        </h2>
        <p>
          {lockedCategory === 'holiday'
            ? 'Holiday lighting installs for homes and businesses across the Kansas City metro.'
            : lockedCategory === 'lawns'
              ? 'Lawn care and landscaping work for neighbors across the I-70 corridor.'
              : 'Lawn care and holiday lighting work for neighbors across the I-70 corridor.'}
        </p>
      </div>

      {lockedCategory ? null : (
        <div
          className="our-work-tabs"
          role="tablist"
          aria-label="Gallery category"
          id={tablistId}
        >
          {TABS.map((tab) => {
            const selected = category === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${tablistId}-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${tablistId}-panel`}
                tabIndex={selected ? 0 : -1}
                className={selected ? 'on' : undefined}
                onClick={() => setCategory(tab.id)}
                onKeyDown={(e) => {
                  const idx = TABS.findIndex((t) => t.id === category)
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault()
                    const next =
                      e.key === 'ArrowRight'
                        ? TABS[(idx + 1) % TABS.length]
                        : TABS[(idx - 1 + TABS.length) % TABS.length]
                    setCategory(next.id)
                    document.getElementById(`${tablistId}-${next.id}`)?.focus()
                  }
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      )}

      <div
        className="our-work-grid"
        role="tabpanel"
        id={`${tablistId}-panel`}
        aria-labelledby={
          lockedCategory
            ? headingId
            : `${tablistId}-${lockedCategory ?? category}`
        }
      >
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className="our-work-tile"
            onClick={() => openLightbox(index)}
            aria-label={`View larger: ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      {activeItem ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={closeLightbox}
        >
          <div
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              aria-label="Close gallery"
              onClick={closeLightbox}
            >
              <Icon name="x" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              className="lightbox-nav prev"
              aria-label="Previous photo"
              onClick={showPrev}
            >
              <Icon name="arrow" strokeWidth={2.2} />
            </button>
            <figure>
              <img src={activeItem.src} alt={activeItem.alt} />
              <figcaption>
                {lightboxIndex! + 1} / {items.length} · {activeItem.alt}
              </figcaption>
            </figure>
            <button
              type="button"
              className="lightbox-nav next"
              aria-label="Next photo"
              onClick={showNext}
            >
              <Icon name="arrow" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
