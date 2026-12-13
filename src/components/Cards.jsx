import { useNavigate } from "react-router";
import "./Cards.css"

export default function Cards( {animeList} ){
    const navigate = useNavigate();

    return(
        <div className= "cards"> {animeList.map((anime) => (
            <button key={anime.mal_id} onClick={()=> navigate(`/discover/${anime.mal_id}`)}>
                <img 
                src= {anime.images.jpg.image_url} 
                alt= {`Cover poster for {anime.title}`}
                />
            <p>{anime.title}</p>
            <p>{anime.score}</p>
            </button>
            ))}
        </div>
        )
    }
