import Header from "../components/Header"
import Cards from "../components/Cards"

export default function DiscoveryPage(){

    return(
        <div>
        <Header/>
        <h2>DISCOVER ANIME !</h2>
        <input type="text" placeholder="Search anime ..." />
        <Cards/>
        </div>
    )
}