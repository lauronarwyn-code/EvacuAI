import { Routes, Route } from 'react-router-dom'
import Header from './components/header'
import HomePage from './pages/home'
import MapPage from './pages/map'
import DashboardPage from './pages/dashboard'

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  )
}
