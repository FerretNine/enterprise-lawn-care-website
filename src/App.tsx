import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HolidayLighting } from './pages/HolidayLighting'
import { Home } from './pages/Home'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="holiday-lighting" element={<HolidayLighting />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
