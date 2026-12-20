import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

const HolidayLighting = lazy(() =>
  import('./pages/HolidayLighting').then((m) => ({ default: m.HolidayLighting })),
)
const OurWorkPage = lazy(() => import('./pages/OurWorkPage'))
const EstimatePage = lazy(() =>
  import('./pages/EstimatePage').then((m) => ({ default: m.EstimatePage })),
)

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="our-work"
          element={
            <Suspense fallback={<RouteFallback />}>
              <OurWorkPage />
            </Suspense>
          }
        />
        <Route
          path="holiday-lighting"
          element={
            <Suspense fallback={<RouteFallback />}>
              <HolidayLighting />
            </Suspense>
          }
        />
        <Route
          path="estimate"
          element={
            <Suspense fallback={<RouteFallback />}>
              <EstimatePage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
