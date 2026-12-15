import Navigation from "../components/Navigation"
import { useNavigate } from "react-router"
import "./HomePage.css"

export default function HomePage(){
    const navigate = useNavigate();

    return(
        <div className="home-page">
            <Navigation/>
            <div className="home-page-content">
            <img
                src= {`${import.meta.env.BASE_URL}images/OtanimeLogo.png`}
                alt= "Otanime Logo"
                className="home-page-logo"/>
            <h2>Track, discover, and find your next <span className="pink-bold">anime.</span></h2>
            <p>Browse anime, organize your watchlist, and get recommendations based on what you like.</p>
            <button className="home-enter-button" onClick={() => navigate (`/discover`)}>Enter</button>
            </div>
        </div>
    )
}