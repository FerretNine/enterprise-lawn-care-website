import { useCallback, useEffect, useRef } from 'react'
import type { TouchEvent } from 'react'
import type { GalleryItem } from '../data/gallery'
import { Icon } from './Icon'

type LightboxProps = {
  items: readonly GalleryItem[]
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const touchStartX = useRef<number | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const activeItem = items[index]

  const showPrev = useCallback(() => {
    if (items.length === 0) return
    onIndexChange((index - 1 + items.length) % items.length)
  }, [index, items.length, onIndexChange])

  const showNext = useCallback(() => {
    if (items.length === 0) return
    onIndexChange((index + 1) % items.length)
  }, [index, items.length, onIndexChange])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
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
  }, [onClose, showPrev, showNext])

  if (!activeItem) return null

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

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.alt}
      onClick={onClose}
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
          onClick={onClose}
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
            {index + 1} / {items.length} · {activeItem.alt}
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
  )
}
