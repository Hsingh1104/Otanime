import Navigation from "../components/Navigation"
import { useNavigate } from "react-router"

export default function HomePage(){
    const navigate = useNavigate();

    return(
        <div>
            <h1>Otanime</h1>
            <Navigation/>
            <h2>Track, discover, and find your next anime .</h2>
            <p>Browse anime, organize your watchlist, and get recommendations based on what you like.</p>
            <button onClick={() => navigate (`/discover`)}>Enter</button>
        </div>
    )
}