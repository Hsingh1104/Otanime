import "./RecommendationPage.css";
import Header from "../components/Header";
import { useState, useEffect } from "react";

export default function RecommendationPage( {likedAnime, setLikedAnime} ) {
    const [selectedAnime, setSelectedAnime] = useState(null);
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
    if (!selectedAnime) return;

    fetch(`https://api.tenrai.org/v1/anime/${selectedAnime}/recommendations?sfw-strict`)
        .then((response) => response.json())
        .then((data) => setRecommendations(data.data));
}, [selectedAnime]);

    return (
        <div>
            <Header />
            <section className="liked-anime">
                <h2>Your Liked Anime</h2>

                {likedAnime.map((anime) => (
                <button key={anime.mal_id} onClick={() => setSelectedAnime(anime.mal_id)}>
                    <img
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    />
                    <p>{anime.title}</p>
                </button>
                ))}
            </section>

        </div>
    )
}



// verify before removing
// hamburger menu