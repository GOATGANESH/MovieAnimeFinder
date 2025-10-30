import { CookingPot, Slice } from "lucide-react";
import React, { createContext, useEffect, useState } from "react";

export const MovieContext = createContext();
  function shuffleArray(array) {
  let currentIndex = array.length;
  let randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array; // Returns the shuffled array (modifies the original array in place)
}
const MovieContextProvider = ({ children }) => {
  const [movieData, setMovieData] = useState(null);
  const[counter,setCounter]=useState(0);
  const [flag, setFlag] = useState(
    localStorage.getItem("movies") ? true : false
  );

  useEffect(() => {
    if (!flag) {
      let keys = ["india", "avengers", "indian", "evil", "furious","smile","man"];
      let collected = [];
      keys.forEach((key, i) => {
        fetch(`https://www.omdbapi.com/?s=${key}&page=1&apikey=8cd6d837`)
          .then((res) => res.json())
          .then((data) => {
            collected = [...collected, ...data.Search];
            if (collected.length > 40)
              localStorage.setItem("movies", JSON.stringify(collected));
            setMovieData((prev) => [...prev, ...collected]);
          });
      });
    }
    else{
      setMovieData(JSON.parse(localStorage.getItem('movies')))
    }
  }, []);
  
  return (
    <MovieContext.Provider value={movieData?[shuffleArray(movieData), setMovieData,counter,{setCounter}]:[]}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContextProvider;
