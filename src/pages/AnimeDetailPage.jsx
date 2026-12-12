import { useState, useEffect } from "react";
import Header from "../components/Header"
import { useParams, useNavigate } from "react-router"

export default function AnimeDetailPage( {setWatchList} ){
    const [animeDetails, setAnimeDetails] = useState();
    const {id} = useParams();
    const navigate = useNavigate();

// updated handler function to prevent duplicates by checking animes from currentList 
    const handleWatchList = () => {
        if (!animeDetails?.data) return;

        setWatchList((currentList) => {
            console.log("Current list:", currentList);
            console.log("Adding anime ID:", animeDetails.data.mal_id);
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
            <h3>{animeDetails?.data?.title}</h3>
            <li>
                <ul>{animeDetails?.data?.score}</ul>
                <ul>{animeDetails?.data?.episodes} Episodes</ul>
                <ul>{animeDetails?.data?.airing ? "New Episodes Coming!" : "" }</ul>
            </li>
            <p>{animeDetails?.data?.synopsis?.replace("[Written by MAL Rewrite]", "")}</p>
            <button onClick = {handleWatchList}> + ADD TO WATCHLIST !</button>
            <button>LIKE !</button>
            <br/>
            <button onClick={() => navigate (`/discover`)}>Back To Discover</button>
        </div>



    )
}

// TO DO:
// 1. add conditional to "episodes" if only 1 episode
// 2. add like and rating emoji's
// 3. make buttons work
// 4. error handling 