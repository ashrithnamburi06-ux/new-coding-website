import { Routes, Route } from 'react-router-dom'
import MarketingLayout from './layouts/MarketingLayout'
import PortalLayout from './layouts/PortalLayout'
import Home from './pages/Home'
import PortalDashboard from './pages/PortalDashboard'

function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route path="/portal" element={<PortalLayout />}>
        <Route index element={<PortalDashboard />} />
      </Route>
    </Routes>
  )
}

export default App
