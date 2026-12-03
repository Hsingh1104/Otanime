import { useState, useEffect } from "react";

export default function Cards(){
    const [cardData, setCardData] = useState( {data: []} );
    
    useEffect(() => {
        fetch("https://api.tenrai.org/v1/anime")
            .then((response) => response.json())
            .then((data) => setCardData(data));
    }, []);

    return(
        <div className= "cards"> {cardData.data.map((anime) => 
            (<img 
                key={anime.mal_id} 
                src= {anime.images.jpg.image_url} 
                alt= {anime.title}
            />)
        )}
    
        </div>
    )
}