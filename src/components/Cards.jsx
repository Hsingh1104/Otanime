import { useState, useEffect } from "react";

export default function Cards( {search} ){
    const [cardData, setCardData] = useState( {data: []} );
    const userSearch = search.trim()
    
    useEffect(() => {
        fetch(`https://api.tenrai.org/v1/anime?q=${userSearch}`)
            .then((response) => response.json())
            .then((data) => setCardData(data));
    }, [userSearch]);

    return(
        <div className= "cards"> {cardData.data.map((anime) => (
            <div key={anime.mal_id}>
                <img 
                src= {anime.images.jpg.image_url} 
                alt= "Cover poster for {anime.title}"
                />
            <p>{anime.title}</p>
            <p>{anime.score}</p>
            </div>
            ))}
        </div>
        )
    }
