import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import "./Cards.css"

export default function Cards( {search} ){
    const [cardData, setCardData] = useState( {data: []} );
    const userSearch = search.trim();
    const navigate = useNavigate();
    
    useEffect(() => {
        fetch(`https://api.tenrai.org/v1/anime?q=${userSearch}&order_by=members&sort=desc&sfw-strict`)
            .then((response) => response.json())
            .then((data) => setCardData(data));
    }, [userSearch]);

    return(
        <div className= "cards"> {cardData.data.map((anime) => (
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
