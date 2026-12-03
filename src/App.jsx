import './App.css'
import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import DiscoveryPage from './pages/DiscoveryPage'

function App() {

  return (
    <div>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoveryPage />} />
      </Routes>

    </div>
  )
}

export default App
