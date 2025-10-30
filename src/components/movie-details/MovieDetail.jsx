import React, { useContext, useEffect, useState } from "react";
import { WatchListContext } from "../context/WatchListContextProvider";

const MovieDetail = ({ data, setMoviePage }) => {
  const [movieInfo, setMovieInfo] = useState(null);
  const [watchlistData, setWatchlistData] = useContext(WatchListContext);
  const [saveToWatchlistFlag, setSaveToWatchlistFlag] = useState(false);
  const [inBucketFlag, setInBucketFlag] = useState(
    JSON.parse(localStorage.getItem("watchlist")).find((obj) => obj.imdbID == data.imdbID));

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${data.imdbID}&apikey=8cd6d837`)
      .then((res) => res.json())
      .then((data) => {
        setMovieInfo(data);
      });
  }, [data]);

 
  useEffect(() => {
    if (saveToWatchlistFlag) {
      document.querySelector(".add").style.display = "initial";
    } else {
      document.querySelector(".add").style.display = "none";
    }
  }, [saveToWatchlistFlag]);

  const watchlistHandler = () => {
   
    if (!inBucketFlag) {
     setInBucketFlag(prev=>true)
      setSaveToWatchlistFlag(true);
      setTimeout(() => {
        setSaveToWatchlistFlag(false);
      }, 700);

      setWatchlistData((prev) => [...prev, data]);
      document.querySelector(".watchlist h3").innerHTML =
        "Remove from watchlist";
    }
  };
  
  return (
    <div className="text-white h-full w-full border-2 flex flex-col md:flex-row lg:flex-row items-center border-yellow-400 p-3 overflow-auto">
      <div className="image lg:p-8 flex lg:border-e-2 border-white justify-center overflow-hidden   mb-1 w-full cursor-pointer">
        <img
          src={data.Poster ? data.Poster : "No Poster Available"}
          alt={data.Title}
          className="lg:h-full object-contain rounded-md object-top "
        />
      </div>
      <div className="info h-full lg:px-8 py-2 w-full flex gap-2 flex-col text-white">
        <h1 className="text-2xl lg:text-4xl font-bold text-yellow-200 text-center mb-4">
          {" "}
          {movieInfo?.Title}
        </h1>
        {movieInfo ? (
          <ul className="list-none flex flex-col gap-y-2">
            <li className="text-sm lg:text-xl font-semibold  text-yellow-300">
              Released :{" "}
              <span className="text-white">{movieInfo.Released}</span>
            </li>
            <li className="text-[14px] lg:text-xl font-semibold text-yellow-300">
              Genre : <span className="text-white">{movieInfo.Genre}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Rated : <span className="text-white">{movieInfo.Rated}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Language :{" "}
              <span className="text-white">{movieInfo.Language}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Director :{" "}
              <span className="text-white">{movieInfo.Director}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Production :{" "}
              <span className="text-white">{movieInfo.Production}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              RunTime : <span className="text-white">{movieInfo.Runtime}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Plot :{" "}
              <span className="text-white text-sm lg:text-lg">
                {movieInfo.Plot}
              </span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              Box Office Collection :{" "}
              <span className="text-white">{movieInfo.BoxOffice}</span>
            </li>
            <li className="text-sm lg:text-xl font-semibold text-yellow-300">
              IMDB Rating :{" "}
              <span className="text-white">{movieInfo.imdbRating}</span>
            </li>
          </ul>
        ) : (
          <div className="text-white font-bold text-xl lg:text-3xl text-center">
            Loading.....
          </div>
        )}
        <div className="controls mt-3 pb-3 flex flex-wrap justify-center lg:justify-normal gap-3">
          <div className="flex flex-col items-center relative">
            <p className="add text-[3px] absolute bottom-6 lg:bottom-8  text-green-300">
              Added!
            </p>
            <button
              onClick={watchlistHandler}
              className="watchlist text-sm lg:text-lg py-1 px-2 bg-blue-700 text-white rounded-md cursor-pointer active:scale-95"
            >
              <h3>
                {inBucketFlag
                  ? "Added"
                  : "Add to watchlist"}
              </h3>
            </button>
          </div>
          <button
            onClick={() => {
              setMoviePage(false);
            }}
            className=" text-sm lg:text-lg py-1 px-2 bg-blue-700 text-white rounded-md cursor-pointer active:scale-95"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
