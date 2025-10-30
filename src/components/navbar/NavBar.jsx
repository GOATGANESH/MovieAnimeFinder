import React, { useEffect, useRef, useState } from "react";
import { useContext } from "react";
import { WatchListContext } from "../context/WatchListContextProvider";
import { Search, X } from "lucide-react";
const NavBar = ({ movieData, setMovieData, setMoviePage,setResultFlag }) => {
  const [watchlistData, setWatchlistData, showWatchlist, setShowWatchlist] =
    useContext(WatchListContext);
  const [flag, setFlag] = useState(false);
  const [movieCounter, setMovieCounter] = useState(watchlistData?.length);
  const [searchMovieName, setSearchMovieName] = useState("");

  useEffect(() => {
    setMovieCounter((prev) => (watchlistData ? watchlistData.length : 0));
  }, [watchlistData]);

  const showWatchlistHandler = () => {
    setWatchlistData((prev) => JSON.parse(localStorage.getItem("watchlist")));
    if (flag == false) {
      setMoviePage((prev) => false);
      setShowWatchlist((prev) => true);
      setFlag((prev) => !prev);
    } else {
      setMoviePage((prev) => false);
      setShowWatchlist((prev) => false);
      setFlag((prev) => !prev);
    }
  };
  const movieSearchHandler = () => {
    if(searchMovieName!=""){
      setShowWatchlist((prev) => false);
      setMoviePage(prev=>false)
      let collected=[]
    fetch(`https://www.omdbapi.com/?s=${searchMovieName}&page=1&apikey=8cd6d837`)
      .then((res) => res.json())
      .then((data) => {
        if(data.Response!='False'){
        collected = [...collected, ...data.Search];
        setMovieData((prev) => [ ...collected]);
        }
        else{
          setResultFlag(prev=>false);
        }
      });
    }
   
  };
  return (
    <div className='relative navbar bg-[url("https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQdHbjrX0uL1mH7uUW7VZ-p5GJOSNNRko_9A_12Mlv5wVYQIDy4nuupxLHxkDj9V0e1OLBs_s8ZlxFkyhPlK5XkrlTK0c7yP42LLinQdYhz8lqfgUcOH68JAbEcY45jG02gCI1NyKVf1lqxsQFmcNN5szbv8.jpg?r=aee")] bg-no-repeat bg-cover items-center text-white flex justify-between p-8 h-[70px] w-full'>
      <div className="logo font-bold text-3xl lg:text-4xl">MovieHuB</div>
      <div className="info flex items-center gap-3">
        <div className="search-section  flex gap-2 items-center justify-center">
          <div className="input-movie-name relative">
            <input
              type="text"
              name="MovieSearchField"
              id="MovieSearchField"
              placeholder="Search Movie"
              className="placeholder:text-stone-400 border-2 border-red-400 py-1 px-4 rounded-full transition-all w-[300px] outline-blue-600 text-sm"
              value={searchMovieName}
              onChange={(e) => {
                setSearchMovieName(e.target.value);
              }}
            />
            <div
              onClick={() => {
                setMoviePage(prev=>false);
                setMovieData(prev=>JSON.parse(localStorage.getItem("movies")))
                setSearchMovieName("");
              }}
              style={{ display: searchMovieName != "" ? "initial" : "none" }}
              className="absolute top-[5px] right-2 cursor-pointer"
            >
              <X size={18} />
            </div>
          </div>
          <button onClick={movieSearchHandler} className="cursor-pointer">
            <Search />
          </button>
        </div>
        <button
          onClick={showWatchlistHandler}
          className="watchlist text-md lg:text-md py-1 px-2 bg-blue-700 text-white rounded-md cursor-pointer active:scale-95"
        >
          {showWatchlist ? "Home" : `WatchList[${movieCounter}]`}
        </button>
      </div>
    </div>
  );
};

export default NavBar;
