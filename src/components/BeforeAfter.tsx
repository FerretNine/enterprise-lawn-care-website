import { useCallback, useRef, useState } from 'react'
import { Icon } from './Icon'

type Props = {
  beforeSrc: string
  afterSrc: string
  beforeAlt?: string
  afterAlt?: string
}

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Lawn before Enterprise Lawn Care service',
  afterAlt = 'Lawn after Enterprise Lawn Care service',
}: Props) {
  const [pos, setPos] = useState(58)
  const dragging = useRef(false)
  const axis = useRef<'h' | 'v' | null>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const frame = useRef<HTMLDivElement>(null)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frame.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(92, Math.max(8, next)))
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    axis.current = null
    start.current = { x: e.clientX, y: e.clientY }
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || !start.current) return

    if (axis.current === null) {
      const dx = Math.abs(e.clientX - start.current.x)
      const dy = Math.abs(e.clientY - start.current.y)
      if (dx < 8 && dy < 8) return
      axis.current = dx > dy ? 'h' : 'v'
      if (axis.current === 'v') {
        dragging.current = false
        return
      }
      updateFromClientX(start.current.x)
    }

    if (axis.current !== 'h') return
    e.preventDefault()
    updateFromClientX(e.clientX)
  }

  const onPointerUp = () => {
    dragging.current = false
    axis.current = null
    start.current = null
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPos((p) => Math.max(8, p - 3))
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPos((p) => Math.min(92, p + 3))
    }
  }

  const top = pos
  const bottom = Math.max(8, pos - 12)

  return (
    <section className="ba" aria-label="Before and after comparison">
      <div
        className="ba-frame"
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img className="ba-before" src={beforeSrc} alt={beforeAlt} draggable={false} />
        <img
          className="ba-after"
          src={afterSrc}
          alt={afterAlt}
          draggable={false}
          style={{
            clipPath: `polygon(${top}% 0, 100% 0, 100% 100%, ${bottom}% 100%)`,
          }}
        />
        <svg
          className="ba-ln"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={`M${top} 0 L${bottom} 100`}
            stroke="#79D021"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="ba-lbl left">Before</div>
        <div className="ba-lbl right">After</div>
        <button
          type="button"
          className="ba-knob"
          style={{ left: `${(top + bottom) / 2}%` }}
          aria-label="Drag to compare before and after"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(pos)}
          role="slider"
          onKeyDown={onKeyDown}
        >
          <Icon name="arrow" strokeWidth={2.4} />
          Drag
        </button>
        <div className="ba-cap">
          <span className="tag">Before &amp; after</span>
          <h3 className="H">
            Same yard.
            <br />
            Whole new curb appeal.
          </h3>
        </div>
      </div>
    </section>
  )
}
