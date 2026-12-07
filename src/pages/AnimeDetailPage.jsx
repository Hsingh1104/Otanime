import { useState, useEffect } from "react";
import Header from "../components/Header"
import { useParams } from "react-router"

export default function(){
    const [animeDetails, setAnimeDetails] = useState();
    const {id} = useParams();

    useEffect(()=> {
        fetch(`https://api.tenrai.org/v1/anime/${id}`)
            .then((response) => response.json())
            .then((data) => setAnimeDetails(data));
    },[id])

    return(
        <div>
            <Header/>
            <img 
                src= {animeDetails?.data?.images?.jpg?.image_url} 
                alt= {`Cover poster for {animeDetails?.data?.title}`}
                />
        </div>



    )
}