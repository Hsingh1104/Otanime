import "./AboutPage.css";
import Header from "../components/Header";

export default function AboutPage() {

    return(
        <div className="about-page">
            <Header />
                <div className="about-info">
                <h2>About <span className="pink-bold"> Otanime</span></h2>
                 <p> Otanime helps anime fans discover new shows, manage their watchlist, and find recommendations based on their favorite anime.</p>

                <form className="suggestion-form">
                    <h3>Not seeing your favorite anime?</h3>

                    <label>Name</label>
                    <input type="text" placeholder="Your name" required />

                    <label>Email</label>
                    <input type="email" placeholder="Your email" required />

                    <label>Anime Suggestion:</label>
                    <textarea required />

                    <button type="submit">Submit</button>
                </form>
                </div>
        </div>
    )
}