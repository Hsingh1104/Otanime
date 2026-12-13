import Navigation from "./Navigation"
import "./Header.css"

export default function Header(){

    return(
        <header className="header">
            <img
            className="header-logo"
            src="/images/OtanimeLogo.png"
            alt="Otanime"
            />
            <Navigation />
        </header>
    )
}