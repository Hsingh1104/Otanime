import { useState, useEffect } from "react";
import Header from "../components/Header"
import { useParams, useNavigate } from "react-router"
import "./AnimeDetailPage.css"
import Confirmation from "../components/Confirmation";

export default function AnimeDetailPage( {setWatchList, likedAnime, setLikedAnime} ){
    const [animeDetails, setAnimeDetails] = useState();
    const [showConfirmation, setShowConfirmation] = useState(false);
    const {id} = useParams();
    const navigate = useNavigate();
    const isLiked = likedAnime.some((anime) => anime.mal_id === Number(id));

// updated handler function to prevent duplicates by checking animes from currentList 
    const handleWatchList = () => {
        if (!animeDetails?.data) return;

        setWatchList((currentList) => {
            for (let animes of currentList) {
                if (animes.mal_id === animeDetails.data.mal_id) {
                    return currentList;
                }
            }

            return [
                ...currentList, {...animeDetails.data, status: "planned"}
            ];
        });
    };

// Like/unlike function
    function toggleLike(anime) {
    if (isLiked) {
        setShowConfirmation(true);
    } else {
        setLikedAnime((prev) => [...prev, anime]);
    }
}
            

    useEffect(()=> {
        fetch(`https://api.tenrai.org/v1/anime/${id}`)
            .then((response) => response.json())
            .then((data) => setAnimeDetails(data));
    },[id])

    return(
        <div className="anime-detail-page">
            <Header/>
            {showConfirmation && (
                <Confirmation
                    message="Are you sure you want to unlike this anime?"
                    onCancel={() => setShowConfirmation(false)}
                    onConfirm={() => {
                        setLikedAnime((prev) =>
                            prev.filter((item) => item.mal_id !== Number(id))
                            );
                        setShowConfirmation(false);
                    }}
                />
            )}
            <main className="anime-detail-content">
            <img 
                className="anime-detail-poster"
                src= {animeDetails?.data?.images?.jpg?.image_url} 
                alt= {`Cover poster for {animeDetails?.data?.title}`}
            />
            <section className="anime-detail-info">
                <h3>{animeDetails?.data?.title}</h3>
                <ul>
                    <li>★ {animeDetails?.data?.score}</li>
                    {animeDetails?.data?.episodes && ( <li>{animeDetails.data.episodes} Episodes</li> )}
                    {animeDetails?.data?.airing && ( <li>New Episodes Coming!</li> )}
                </ul>
                <p className="anime-detail-synopsis">{animeDetails?.data?.synopsis?.replace("[Written by MAL Rewrite]", "")}</p>
                <div className="anime-detail-actions"><button onClick = {handleWatchList}> + ADD TO WATCHLIST!</button>
                    <button 
                        disabled={!animeDetails?.data}
                        onClick={() => toggleLike(animeDetails.data)}
                    >
                        {isLiked ? "UNLIKE ♡" : "LIKE 🤍"}
                    </button>
                    <br/>
                </div>
                <button className="anime-back-button" onClick={() => navigate (`/discover`)}>Back To Discover</button>
            </section>
            </main>
        </div>
    )
}