import React from 'react'
import { useState } from 'react'

function FirstState() {
    let [country, setCountry] = useState("India")
    console.log("country", country);
    
    // let country = "India"
    let [rank, setRank] = useState(1)


    let [movie, setMovie] = useState({
        name: "Vikram",
        actor: "Vijay",
        rating: 4.5
    })
    
    console.log("movie", movie);

    let {name,actor,rating}=movie;

    let changeCountry = () => {
        setCountry("USA")
    }


    let changeMovie = () => {
        setMovie({          
            name: "Naban",
            actor: "Vikram",
            rating: 5
        })
    }

    
  return (
    <>
  
    <div>


        Country: {country} <br />
        <button onClick={changeCountry}>change Country</button>
        <br />
        Rank: {rank} <br />
        <button onClick={()=>setRank(4)}>change Rank</button>
      
        <br />
        Movie: {movie.name} <br />
        <button onClick={changeMovie}>change Movie</button>

    
    </div>

    </>
  )
}

export default FirstState
