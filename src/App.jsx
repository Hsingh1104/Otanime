import './App.css'
import { Routes, Route } from 'react-router'
import HomePage from './pages/Homepage'
import DiscoveryPage from './pages/DiscoveryPage'
import AnimeDetailPage from './pages/AnimeDetailPage'
import WatchListPage from './pages/WatchListPage'
import RecommendationPage from './pages/RecommendationPage'
import AboutPage from './pages/AboutPage'
import Footer from './components/Footer'
import { useState , useEffect} from 'react'

function App() {
  const [watchList, setWatchList] = useState(() => {
    const saved = localStorage.getItem("savedAnime");
    return saved ? JSON.parse(saved) : [];
  });

  const [likedAnime, setLikedAnime] = useState(() => {
    const saved = localStorage.getItem("savedLikes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect (() => {
    localStorage.setItem("savedAnime", JSON.stringify(watchList));
  }, [watchList]);

  useEffect(() => {
    localStorage.setItem("savedLikes", JSON.stringify(likedAnime));
  }, [likedAnime]);

  return (
    <div className='layout'>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoveryPage />} />
          <Route path="/discover/:id" element={<AnimeDetailPage setWatchList = {setWatchList} likedAnime = {likedAnime} setLikedAnime = {setLikedAnime} /> }/>
          <Route path="/watchlist" element={<WatchListPage watchList={watchList} setWatchList={setWatchList}/>} /> 
          <Route path ="/recommended" element={<RecommendationPage likedAnime={likedAnime} setLikedAnime={setLikedAnime}/>}/>
          <Route path="/about" element={<AboutPage />} />
      </Routes>
    <Footer />
    </div>
  )
}

export default App
