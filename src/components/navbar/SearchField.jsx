import React from "react";
import { Search, X } from "lucide-react";
import { useState } from "react";
const SearchField = ({ flag, setSearchMovie, setMovieData }) => {
  const [movieName, setMovieName] = useState("");

  function movieSearchHandler() {
    if (movieName != "") {
      fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=8cd6d837`)
        .then((res) =>{

          if(res){
            return res.json()
          }
          else {
            return false
          }
        })
        .then((data) => {
          if(data.Response!="False"){
              setMovieData(data.Search);
          setSearchMovie(null);
          }
          else{
            setMovieData(undefined)
            setSearchMovie(null);
          }
        })
        .catch(err=>{
          alert(err);
        })
    }
  }
  return (
    <div className="searchfield text-white">
      <input
        value={movieName}
        onChange={(e) => {
          setMovieName(e.target.value);
        }}
        type="text"
        name="movie-anime-name"
        placeholder={
          flag == "movie" ? "Search Movie by name" : "Search Anime by name"
        }
        className="movie-anime-input"
      />
      {movieName != "" ? (
        <button
          className="crossMark"
          onClick={(e) => {
            setMovieName("");
            setMovieData(JSON.parse(localStorage.getItem('movies')))
          }}
        >
          <X />
        </button>
      ) : null}
      <button
        onClick={(e) => {
          movieSearchHandler();
        }}
      >
        <Search size={22} />
      </button>
    </div>
  );
};

export default SearchField;
