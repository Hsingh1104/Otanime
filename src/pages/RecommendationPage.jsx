import "./RecommendationPage.css";
import Header from "../components/Header";
import { useState, useEffect } from "react";
import Cards from "../components/Cards";
import Confirmation from "../components/Confirmation";

export default function RecommendationPage( {likedAnime, setLikedAnime} ) {
    const [selectedAnime, setSelectedAnime] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [animeToRemove, setAnimeToRemove] = useState(null);

    useEffect(() => {
    if (!selectedAnime) return;

    fetch(`https://api.tenrai.org/v1/anime/${selectedAnime}/recommendations?sfw-strict`)
        .then((response) => response.json())
        .then((data) => setRecommendations(data.data));
}, [selectedAnime]);

// remove liked anime:
    function removeLikedAnime(anime) {
        setLikedAnime((prev) =>
            prev.filter((item) => item.mal_id !== anime.mal_id)
        );

        if (selectedAnime === anime.mal_id) {
            setSelectedAnime(null);
            setRecommendations([]);
        }
        setAnimeToRemove(null);
    }

    return (
        <div className="recommendation-page">
            <Header />
            {animeToRemove && ( 
                <Confirmation
                    message="Are you sure you want to remove this anime?"
                    onCancel={() => setAnimeToRemove(null)}
                    onConfirm={() => removeLikedAnime(animeToRemove)}
                />
            )}
            <section className="liked-anime">
                <h2>Your Liked Anime</h2>
                {likedAnime.length === 0 && (<p>Like anime from the Discover page to get personalized recommendations!</p>)}
                {likedAnime.map((anime) => (
                <div key={anime.mal_id} className="liked-anime-card">
                <button onClick={() => setSelectedAnime(anime.mal_id)}>
                    <img
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    />
                    <p>{anime.title}</p>
                </button>
                <button onClick={() => setAnimeToRemove(anime)}>
                    Remove
                </button>
                </div>
                ))}
            </section>

            <section className="recommended-anime">
                <h2>Recommended Anime</h2>
                {!selectedAnime && (<p>Select one of your liked anime to discover similar shows!</p>)}

{selectedAnime && recommendations.length === 0 && (<p>No recommendations available yet.</p>)}
                 <Cards animeList={recommendations.map((anime) => anime.entry)}/>
            </section>

        </div>
    )
}



// verify before removing
// hamburger menu