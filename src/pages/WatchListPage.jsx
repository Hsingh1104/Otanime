import Header from "../components/Header"
import { useState, useEffect } from "react"

export default function WatchListPage( {watchList, setWatchList} ){
    const [currentTab, setCurrentTab] = useState("all");
    const filteredList = watchList.filter((anime) => {
        if (currentTab === "all") {
            return true;
        }
        return (anime.status ?? "planned") === currentTab;
    });

// handler function for moving anime status:
    const handleStatusChange = (id, newStatus) => {
        setWatchList((currentList) => 
            currentList.map((anime) => {
                if (anime.mal_id === id) { 
                    return {...anime, status: newStatus};}
                    else {
                    return anime;
                    }
                })
        );
    };

// handler function for removing anime:
    const handleRemoveAnime = (id) => {
        setWatchList((currentList) =>
        currentList.filter((anime)=> anime.mal_id !== id)
    );
    };


    return(
        <div>
            <Header/>
            <h2>MY WATCHLIST !</h2>
            <button onClick = {()=> setCurrentTab("all")}>All</button>
            <button onClick = {()=> setCurrentTab("watching")}>Watching</button>
            <button onClick = {()=> setCurrentTab("planned")}>Plan To Watch</button>
            <button onClick = {()=> setCurrentTab("completed")}>Completed</button>
            {filteredList.length === 0 ? <p>No anime to show</p> : 
                <div> {filteredList.map((savedAnime) => ( 
                    
                    <div key={savedAnime.mal_id} >
                        <img 
                        src= {savedAnime.images.jpg.image_url} 
                        alt= {`Cover poster for {savedAnime.title}`}
                        />
                    <p> {savedAnime.title}</p> 
                    <select 
                        value={savedAnime.status ?? "planned"}
                        onChange={(e)=> handleStatusChange(savedAnime.mal_id, e.target.value)}
                    >
                            <option value="planned">Plan To Watch</option>
                            <option value="watching">Watching</option>
                            <option value="completed">Completed</option>
                    </select>
                    <button onClick={() => handleRemoveAnime(savedAnime.mal_id)}>remove</button>
                    </div>))}
                    
                </div>
            }

        </div>
    )
}

// todo
// fix - users can select same show multiple times..
// 