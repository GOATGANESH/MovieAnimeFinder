import React, { useContext, useState } from "react";
import Button from "../others/Button";
import Card from "../movie-anime-container/Card";
import { MovieContext } from "../context/MovieContextProvider";
import MovieDetail from "../movie-details/MovieDetail";
import { WatchListContext } from "../context/WatchListContextProvider";
import WatchList from "../navbar/WatchList";
const ContentContainer = ({ moviePage, setMoviePage,resultFlag }) => {
  if (!JSON.parse(localStorage.getItem("watchlist"))) {
    window.location.reload();
    localStorage.setItem("watchlist", "[]");
  }
  const [movieData, setMovieData, counter] = useContext(MovieContext);
  const [movie, setMovie] = useState(null);
   
  const [watchlistData, setWatchlistData, showWatchlist, setShowWatchlist] =
    useContext(WatchListContext);
  let pages = [];
  let size = 14;
  for (let i = 0; i < movieData?.length; i += size) {
    pages.push(movieData.slice(i, i + size));
  }

  return (
    <div className="content-container p-3 w-full">
      <div className="wrapper h-[92%] overflow-auto border-2 border-white p-1 lg:p-4 gap-x-3 lg:gap-x-2 gap-y-8 flex flex-wrap justify-center items-center">
        {movieData ? (
          moviePage ? (
            <MovieDetail setMoviePage={setMoviePage} data={movie} />
          ) : showWatchlist && watchlistData ? (
            watchlistData.length > 0 ? (
              <WatchList
                watchlistData={watchlistData}
                setMovie={setMovie}
                setMoviePage={setMoviePage}
              />
            ) : (
              <div className="text-white text-center text-xl lg:text-3xl">
                (⊙_⊙)？
                <br />
                Add Some Movies!
                <br />
              </div>
            )
          ) : (
            pages[counter].map((movie, i) => {
              return (
                <Card
                  key={"movie" + i}
                  data={movie}
                  setMovie={setMovie}
                  setMoviePage={setMoviePage}
                />
              );
            })
          )
        ) : (
          resultFlag==false? <div className="text-white text-2xl">No Result Found</div>:
          <div className="text-3xl text-white">Loading....</div>
        ) }
      </div>
      <div
        style={{ display: showWatchlist ? "none" : "flex" }}
        className="controls flex gap-3 justify-center items-center mt-3"
      >
        <Button setMoviePage={setMoviePage} key={"b1"} val={"Previous"} />
        <div className="text-white">
          <h4>Page {counter + 1}</h4>
        </div>
        <Button setMoviePage={setMoviePage} key={"b2"} val={"Next"} />
      </div>
    </div>
  );
};

export default ContentContainer;
