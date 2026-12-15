import Header from "../components/Header"
import Cards from "../components/Cards"
import { useState, useEffect } from "react";
import "./DiscoveryPage.css";

export default function DiscoveryPage(){
    const [search, setSearch] = useState("");
    const [cardData, setCardData] = useState( {data: []} );
    const userSearch = search.trim();

    useEffect(() => {
        fetch(`https://api.tenrai.org/v1/anime?q=${userSearch}&order_by=members&sort=desc&sfw-strict`)
            .then((response) => response.json())
            .then((data) => setCardData(data));
    }, [userSearch]);

    return(
        <div className="discovery-page">
        <Header/>
        <div className="discovery-page-content">
        <h2 className="discovery-title">DISCOVER <span className="pink-bold">ANIME!</span></h2>
            <input 
            className="searchbar"
            type="text" 
            id="input-box" 
            placeholder="Search anime ..."
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            />
        <Cards animeList={cardData.data}/>
        </div>
        </div>
    )
}