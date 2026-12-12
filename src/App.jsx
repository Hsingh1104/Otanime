import './App.css'
import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import DiscoveryPage from './pages/DiscoveryPage'
import AnimeDetailPage from './pages/AnimeDetailPage'
import WatchListPage from './pages/WatchListPage'
import { useState , useEffect} from 'react'

function App() {
  const [watchList, setWatchList] = useState(() => {
    const saved = localStorage.getItem("savedAnime");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect (() => {
    localStorage.setItem("savedAnime", JSON.stringify(watchList));
  }, [watchList]);

  return (
    <div>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoveryPage />} />
          <Route path="/discover/:id" element={<AnimeDetailPage setWatchList = {setWatchList}/>} />
          <Route path="/watchlist" element={<WatchListPage watchList={watchList} setWatchList={setWatchList}/>} /> 
      </Routes>

    </div>
  )
}

export default App
