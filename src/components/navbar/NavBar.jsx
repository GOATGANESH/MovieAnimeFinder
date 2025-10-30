import React, { useEffect, useRef, useState } from 'react'
import { useContext } from 'react';
import { WatchListContext } from '../context/WatchListContextProvider';
const NavBar = ({setMoviePage}) => {
  const [watchlistData, setWatchlistData,showWatchlist,setShowWatchlist] = useContext(WatchListContext);
  const [flag, setFlag] = useState(false)
  const [movieCounter, setMovieCounter] = useState(watchlistData?.length)

  useEffect(()=>{
    setMovieCounter(prev=>watchlistData?watchlistData.length:0)
  },[watchlistData])
  
  const showWatchlistHandler=()=>{
  
    setWatchlistData(prev=>JSON.parse(localStorage.getItem('watchlist')))
    if(flag==false){
      setMoviePage(prev=>false)
      setShowWatchlist(prev=>true)
      setFlag(prev=>!prev)

    }
    else{
      setMoviePage(prev=>false)
      setShowWatchlist(prev=>false)
      setFlag(prev=>!prev)
    }
    
  }
  return (
    <div className='bg-[url("https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQdHbjrX0uL1mH7uUW7VZ-p5GJOSNNRko_9A_12Mlv5wVYQIDy4nuupxLHxkDj9V0e1OLBs_s8ZlxFkyhPlK5XkrlTK0c7yP42LLinQdYhz8lqfgUcOH68JAbEcY45jG02gCI1NyKVf1lqxsQFmcNN5szbv8.jpg?r=aee")] bg-no-repeat bg-cover items-center text-white flex justify-between p-8 h-[70px] w-full'>
        <div className="logo font-bold text-3xl lg:text-4xl">MovieHuB</div>
        <div className="info">
            <button onClick={showWatchlistHandler} className='watchlist text-md lg:text-lg py-1 px-2 bg-blue-700 text-white rounded-md cursor-pointer active:scale-95'>{showWatchlist?"Home":`WatchList(${movieCounter})`}</button>
        </div>
    </div>

  )
}

export default NavBar