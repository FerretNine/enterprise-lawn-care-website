import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

function scrollToLocation(hash: string) {
  if (hash) {
    const el = document.getElementById(hash.replace('#', ''))
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
      return
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

export function Layout() {
  const location = useLocation()

  useEffect(() => {
    const html = document.documentElement
    const previous = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'

    let cancelled = false
    const scroll = () => {
      if (!cancelled) scrollToLocation(location.hash)
    }

    scroll()
    const frame = window.requestAnimationFrame(() => {
      scroll()
      window.requestAnimationFrame(scroll)
    })
    const timer = window.setTimeout(scroll, 350)
    void document.fonts?.ready.then(scroll)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      html.style.scrollBehavior = previous
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <a className="sr-only" href="#main">
        Skip to content
      </a>
      <Header />
      <div id="main">
        <Outlet />
      </div>
      <Footer />
    </>
  )
}
