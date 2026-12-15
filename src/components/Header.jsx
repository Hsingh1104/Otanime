import Navigation from "./Navigation"
import "./Header.css"

export default function Header(){

    return(
        <header className="header">
            <img
            className="header-logo"
            src={`${import.meta.env.BASE_URL}images/OtanimeLogo.png`}
            alt="Otanime"
            />
            <Navigation />
        </header>
    )
}