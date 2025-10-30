import React, { useContext } from "react";
import { WatchListContext } from "../context/WatchListContextProvider";

const Card = ({ data,idx, setMovie, setMoviePage }) => {
  const [watchlistData, setWatchlistData, showWatchlist, setShowWatchlist] =
    useContext(WatchListContext);

  const movieHandler = () => {
    setMovie(data);
    setMoviePage(true);
  };
  const movieRemoveHandler=(e)=>{
    e.stopPropagation()
    // if(watchlistData.length==1){
    //   setWatchlistData(prev=>[])
    //   localStorage.setItem('watchlist','[]')
    // }
    // else{
    //   let newData=watchlistData.filter(movie=>movie.imdbID!=data.imdbID)
    //   setWatchlistData(prev=>newData)
    // }
    let newData=[...watchlistData]
    newData.splice(idx,1)
    if(newData.length==0){
      setWatchlistData(prev=>[])
      localStorage.setItem('watchlist','[]')
    }else{
      setWatchlistData(prev=>newData)
    }
  }
  return (
    <div
      onClick={movieHandler}
      className="card active:scale-95 fade relative   border border-yellow-300 rounded-sm bg-[#1b191933] h-[270px] lg:h-[320px] w-[150px] lg:w-[200px]"
    >
      {showWatchlist?<button onClick={(e)=>{movieRemoveHandler(e)}} className="remove py-1 px-2 bg-red-600 text-white rounded-sm text-xs cursor-pointer absolute top-0 left-0">Remove</button>:<></>}
      <div className="image  rounded-sm overflow-hidden h-4/5 mb-1 w-full cursor-pointer">
        <img
          src={data.Poster ? data.Poster : "No Poster Available"}
          alt={data.Title}
          className="h-full w-full object-cover rounded-md object-top text-white"
        />
      </div>
      <div className="info h-1/5  w-full flex  flex-col text-white items-center justify-start">
        <h2 className="font-bold text-xs lg:text-[13px] text-yellow-200 cursor-pointer text-center">
          {data.Title}
        </h2>
        <h3 className="text-[12px] w-full font-semibold text-yellow-400 text-center cursor-pointer">
          See Details....
        </h3>
      </div>
    </div>
  );
};

export default Card;
