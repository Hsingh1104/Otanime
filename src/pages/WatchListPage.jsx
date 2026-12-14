import Header from "../components/Header"
import { useState, useEffect } from "react"
import "./WatchListPage.css";
import Confirmation from "../components/Confirmation";

export default function WatchListPage( {watchList, setWatchList} ){
    const [currentTab, setCurrentTab] = useState("all");
    const [animeToRemove, setAnimeToRemove] = useState(null);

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
    setAnimeToRemove(null);
    };


    return(
        <div className="watchlist-page">
            <Header/>
            {animeToRemove && (
                <Confirmation
                    message="Are you sure you want to remove this anime from your watchlist?"
                    onCancel={() => setAnimeToRemove(null)}
                    onConfirm={() => handleRemoveAnime(animeToRemove.mal_id)}
                />
            )}
            <main className="watchlist-content">
                <h2 className="watchlist-title">MY WATCHLIST !</h2>
                    <div className="watchlist-tabs">
                        <button className={currentTab === "all" ? "active" : ""}
                        onClick = {()=> setCurrentTab("all")}>All</button>
                        <button className={currentTab === "watching" ? "active" : ""}
                        onClick = {()=> setCurrentTab("watching")}>Watching</button>
                        <button className={currentTab === "planned" ? "active" : ""}
                        onClick = {()=> setCurrentTab("planned")}>Plan To Watch</button>
                        <button className={currentTab === "completed" ? "active" : ""}
                        onClick = {()=> setCurrentTab("completed")}>Completed</button>
                    </div>

                {filteredList.length === 0 ? <p className="watchlist-empty">No anime to show</p> : 
                <div className="watchlist-items"> {filteredList.map((savedAnime) => ( 
                    
                    <div className="watchlist-item" key={savedAnime.mal_id} >
                        <img className="watchlist-poster"
                        src= {savedAnime.images.jpg.image_url} 
                        alt= {`Cover poster for {savedAnime.title}`}
                        />
                    <p className="watchlist-anime-title"> {savedAnime.title}</p> 
                    <select className="watchlist-status"
                        value={savedAnime.status ?? "planned"}
                        onChange={(e)=> handleStatusChange(savedAnime.mal_id, e.target.value)}
                    >
                            <option value="planned">Plan To Watch</option>
                            <option value="watching">Watching</option>
                            <option value="completed">Completed</option>
                    </select>
                    <button className="watchlist-remove"
                    onClick={() => setAnimeToRemove(savedAnime)}>remove</button>
                    </div>))}
                    
                </div>
            }
            </main>
        </div>
    )
}