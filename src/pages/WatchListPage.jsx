import Header from "../components/Header"

export default function( {watchList} ){

    return(
        <div>
            <Header/>
            <h2>MY WATCHLIST !</h2>
            {watchList.length === 0 ? <p>No anime to show</p> : 
                <div> {watchList.map((savedAnime) => ( <p> {savedAnime.title}</p>))} 
                </div>
            }

        </div>

    )
}