import Header from "../components/Header"
import Cards from "../components/Cards"
import { useState, useEffect } from "react";

export default function DiscoveryPage(){
    const [search, setSearch] = useState("");

    return(
        <div>
        <Header/>
        <h2>DISCOVER ANIME !</h2>
            <input 
            type="text" 
            id="input-box" 
            placeholder="Search anime ..."
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            />
        <Cards search={search}/>
        </div>
    )
}