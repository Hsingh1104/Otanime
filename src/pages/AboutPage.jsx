import "./AboutPage.css";
import Header from "../components/Header";
import { useState, useEffect } from "react";

export default function AboutPage() {
    const [randomAnime, setRandomAnime] = useState(null);
    const [submitted, setSubmitted] = useState(false);

// fetch a random anime when the page loads
    useEffect(() => {
        fetch("https://api.tenrai.org/v1/random/anime?sfw=true&sfw-strict=true")
            .then((response) => response.json())
            .then((data) => setRandomAnime(data.data));
    }, []);

// handler for suggestion form
    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
        e.target.reset()}

    return(
        <div className="about-page">
            <Header />

            <section className="about-content">
                {randomAnime && ( 
                    <div className="random-anime">
                        <img
                        src={randomAnime.images.jpg.image_url}
                        alt={randomAnime.title}
                        />
                        <p>{randomAnime.title}</p>
                    </div>
                )}

                <div className="about-info">
                <h2>About <span className="pink-bold"> Otanime</span></h2>
                 <p> Otanime helps anime fans discover new shows, manage their watchlist, and find recommendations based on their favorite anime.</p>

                <form className="suggestion-form" onSubmit={handleSubmit}>
                    <h3>Not seeing your favorite anime?</h3>

                    <label>Name</label>
                    <input type="text" placeholder="Your name" required />

                    <label>Email</label>
                    <input type="email" placeholder="Your email" required />

                    <label>Anime Suggestion:</label>
                    <textarea required />

                    <button type="submit">Submit</button>
                    {submitted && (<p>Thank you!</p>)}
                </form>
                </div>
                </section>
        </div>
    )
}