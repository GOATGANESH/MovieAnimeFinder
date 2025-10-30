import React, { createContext, useEffect, useState } from 'react'

export const WatchListContext = createContext();

const WatchListContextProvider = ({children}) => {
  const [watchlistData,setWatchlistData]  = useState([])
  const [showWatchlist, setShowWatchlist] = useState(false)
  
  useEffect(()=>{
    if(watchlistData?.length>0){
      localStorage.setItem('watchlist',JSON.stringify(watchlistData))
    }
  },[watchlistData])
  useEffect(()=>{
    if(!JSON.parse(localStorage.getItem('watchlist'))){
      localStorage.setItem('watchlist','[]')
    }
  },[])
  return (
    <WatchListContext.Provider value={[watchlistData,setWatchlistData,showWatchlist,setShowWatchlist]}>
        {children}
    </WatchListContext.Provider>
  )
}

export default WatchListContextProvider