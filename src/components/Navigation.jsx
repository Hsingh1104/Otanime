import { Link } from "react-router"

export default function Navigation(){

    return(
        <div>
            <nav>
                <Link to="/">Home</Link>     
                <Link to="/discover">Discover</Link>
                <Link to="/watchlist">Watchlist</Link>
                <Link to="/recommendation">Recommendations</Link>
                <Link to="/about">About</Link>
            </nav>
        </div>
    )
}