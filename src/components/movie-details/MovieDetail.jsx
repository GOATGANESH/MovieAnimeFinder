import { Split } from "lucide-react";
import React, { useEffect } from "react";
import { useState } from "react";
const MovieDetail = ({ movieId, setSearchMovie }) => {
  const [movieDetails, setMovieDetails] = useState(null);

  function getMovieDetails(id) {
    if (id) {
      fetch(`https://www.omdbapi.com/?i=${id}&apikey=8cd6d837`)
        .then((res) => res.json())
        .then((data) => {
          setMovieDetails(data);
        });
   
    }
  }

  useEffect(() => {
    getMovieDetails(movieId);
  }, [movieId]);

  return (
    <div className="w-full lg:w-5/6 flex flex-col lg:flex-row  lg:p-9 ">
      <div className="movie-poster flex justify-center p-2 lg:border-e-2 border-white lg:w-2/4">
        <img
          id="movie-image"
          src={movieDetails?.Poster}
          alt={movieDetails?.Title}
          className="w-52 lg:w-44"
            onError={(e) => {
    e.target.onerror = null; 
    e.target.src = "https://media.istockphoto.com/id/1396814518/vector/image-coming-soon-no-photo-no-thumbnail-image-available-vector-illustration.jpg?s=612x612&w=0&k=20&c=hnh2OZgQGhf0b46-J2z7aHbIWwq8HNlSDaNp2wn_iko=";}}
        />
      </div>
      <div className="movie-info lg:px-8 lg:text-lg text-sm ">
        {
            movieDetails?(
                <div>
                    <h1 className="text-white text-xl bold-text ">
          Title :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Title}
          </span>
        </h1>
        <h3 className="text-white bold-text">
          Released :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Released}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          Genre :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Genre}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          Director :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Director}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          Rated :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Rated}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          RunTime :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Runtime}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          Plot :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.Plot}
          </span>
        </h3>
        <h3 className="text-white bold-text">
          IMDB Rating :{" "}
          <span className="text-yellow-200 bold-text">
            {movieDetails?.imdbRating}
          </span>
        </h3>
        <div className="flex justify-around lg:justify-normal lg:gap-4  mt-4">
          <button className="py-1 px-3 hover:bg-[#636363] hover:text-white cursor-pointer rounded-sm bg-white text-sm text-black">
            Download Movie
          </button>
          <button onClick={()=>{setSearchMovie(null)}} className=" px-3 hover:bg-[#636363] hover:text-white cursor-pointer rounded-sm bg-white text-sm  text-black">
            Go Back
          </button>
        </div>
                </div>
            ):<span className="text-white">Loading....</span>
        }
        
      </div>
    </div>
  );
};

export default MovieDetail;
