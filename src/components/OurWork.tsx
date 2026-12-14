import { lazy, Suspense, useRef, useState } from 'react'
import type { GalleryCategory } from '../data/gallery'
import { GALLERY_BY_CATEGORY } from '../data/gallery'

const Lightbox = lazy(() =>
  import('./Lightbox').then((m) => ({ default: m.Lightbox })),
)

type OurWorkProps = {
  category: GalleryCategory
  headingId?: string
  className?: string
  /** When false, omit the section id (page already has its own landmark). */
  sectionId?: string | false
}

export function OurWork({
  category,
  headingId = 'our-work-heading',
  className = '',
  sectionId = 'our-work',
}: OurWorkProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const lastFocusRef = useRef<HTMLElement | null>(null)
  const items = GALLERY_BY_CATEGORY[category]

  const openLightbox = (index: number) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null
    setLightboxIndex(index)
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    lastFocusRef.current?.focus()
  }

  return (
    <section
      className={`our-work ${className}`.trim()}
      id={sectionId === false ? undefined : sectionId}
      aria-labelledby={headingId}
    >
      <div className="our-work-head">
        <span className="tag">Project gallery</span>
        <h2 className="H" id={headingId}>
          Our <span>Work</span>
        </h2>
        <p>
          {category === 'holiday'
            ? 'Holiday lighting installs for homes and businesses across the Kansas City metro.'
            : 'Lawn care and landscaping work for neighbors across the I-70 corridor.'}
        </p>
      </div>

      <div className="our-work-grid">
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

      {lightboxIndex !== null ? (
        <Suspense fallback={null}>
          <Lightbox
            items={items}
            index={lightboxIndex}
            onClose={closeLightbox}
            onIndexChange={setLightboxIndex}
          />
        </Suspense>
      ) : null}
    </section>
  )
}
