import { useEffect } from 'react'
import { OurWork } from '../components/OurWork'
import { CORE_TOWNS_LIST } from '../lib/constants'

const TITLE =
  'Our Work | Enterprise Lawn Care — Lawn & landscaping gallery'
const DESCRIPTION = `Lawn care and landscaping projects by Enterprise Lawn Care serving ${CORE_TOWNS_LIST}, MO.`

export default function OurWorkPage() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = TITLE
    let meta = document.querySelector('meta[name="description"]')
    const prevDescription = meta?.getAttribute('content') ?? null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', DESCRIPTION)
    return () => {
      document.title = prevTitle
      if (meta && prevDescription !== null) meta.setAttribute('content', prevDescription)
    }
  }, [])

  return (
    <main className="our-work-page">
      <OurWork category="lawns" headingId="our-work-page-heading" />
    </main>
  )
}
