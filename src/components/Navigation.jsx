import { Link } from "react-router";
import "./Navigation.css";

export default function Navigation(){

    return(
        <div>
            <nav className="nav-menu">
                <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/discover">Discover</Link></li>
                <li><Link to="/watchlist">Watchlist</Link></li>
                <li><Link to="/recommendation">Recommendations</Link></li>
                <li><Link to="/about">About</Link></li>
                </ul>
            </nav>
        </div>
    )
}