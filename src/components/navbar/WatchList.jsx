import React from "react";
import Card from "../movie-anime-container/Card";

const WatchList = ({watchlistData,setMovie,setMoviePage}) => {
      
  return (
    <div className="w-full h-full flex flex-col">
      <div className="title w-full p-1 h-1/8">
        <h1 className="text-yellow-300 font-bold text-2xl lg:text-5xl text-center">
          Movies in WatchList
        </h1>
      </div>
      <div className="flex p-2 flex-wrap gap-y-2 gap-1 justify-center overflow-auto w-full h-7/8">
        {watchlistData.map((movie, i) => {
          return (
            <Card
              key={"movie" + i}
              data={movie}
              idx={i}
              setMovie={setMovie}
              setMoviePage={setMoviePage}
            />
          );
        })}
      </div>
    </div>
  );
};

export default WatchList;
