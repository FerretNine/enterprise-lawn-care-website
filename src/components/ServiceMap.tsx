import { useEffect, useRef, useState } from 'react'
import { buildServiceMapSvg, MAP_THEME_C3 } from '../lib/map'

export function ServiceMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [svg, setSvg] = useState('')

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let lastW = 0
    let lastH = 0
    const render = () => {
      const w = Math.max(320, Math.round(el.clientWidth))
      const h = Math.max(360, Math.round(el.clientHeight))
      if (w === lastW && h === lastH) return
      lastW = w
      lastH = h
      setSvg(
        buildServiceMapSvg({
          w,
          h,
          l0: -94.62,
          l1: -93.86,
          mid: 38.98,
          theme: MAP_THEME_C3,
          holiday: true,
          hq: true,
        }),
      )
    }

    render()
    const ro = new ResizeObserver(render)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="map-wrap" ref={ref} role="img" aria-label="I-70 corridor service area map covering Blue Springs, Grain Valley, Oak Grove, Odessa, and Lee's Summit">
      <div dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="leg">
        <span>
          <em style={{ background: '#79D021' }} />
          Lawn care service area
        </span>
        <span>
          <em style={{ background: '#A7A9AC' }} />
          Holiday lighting coverage
        </span>
      </div>
    </div>
  )
}
