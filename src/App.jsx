import './App.css'
import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import DiscoveryPage from './pages/DiscoveryPage'
import AnimeDetailPage from './pages/AnimeDetailPage'

function App() {

  return (
    <div>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoveryPage />} />
          <Route path="/discover/:id" element={<AnimeDetailPage />} />
      </Routes>

    </div>
  )
}

export default App
