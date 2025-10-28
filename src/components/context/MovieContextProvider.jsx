import React, { createContext, useState,useEffect, useRef } from "react";

export const MovieContext = createContext();

const MovieContextProvider = ({ children }) => {
  const [Movies, setMovies] = useState([]);
  const [Animes, setAnimes] = useState([]);
  let flag=localStorage.getItem('flag')

  function getAnimes() {
    if(flag=='false'){
       let collected = [];
    // let url="https://api.jikan.moe/v4/anime?q=naruto&limit=10"
    let url = "https://api.jikan.moe/v4/top/anime?page=2&limit=6";
    fetch(url)
      .then((res) => res.json())
      .then((resData) => {
        if (resData.data) {
          collected=[...collected, ...resData.data]
          setAnimes(collected);
        }
      });
    }
    else{
      setAnimes(JSON.parse(localStorage.getItem('animes')))
    }
  }

  async function getMovies() {
    if(flag=='false'){
      let collected = [];
    const res = await fetch(
      `https://www.omdbapi.com/?s=india&page=1&apikey=8cd6d837`
    );
    const data = await res.json();

    if (data.Search) {
      collected = [...collected, ...data.Search];
      setMovies(collected);
    }
    }
    else{
      setMovies(JSON.parse(localStorage.getItem('movies')))
    }
  }

  useEffect(() => {
    getMovies();
    getAnimes();
    if(!(localStorage.getItem('flag'))){
      localStorage.setItem('flag','false')
    }
  }, []);

  useEffect(()=>{

    const movies=localStorage.getItem('movies')
    const animes=localStorage.getItem('animes')
    
    if(Movies.length>0 && flag=='false'){
      localStorage.setItem('movies',JSON.stringify(Movies))
      localStorage.setItem('animes',JSON.stringify(Animes))
      localStorage.setItem('flag','true')
    }
    else{
      if(!movies){
        
        localStorage.setItem('movies',JSON.stringify(Movies))
      }
      if(!animes){
         localStorage.setItem('animes',JSON.stringify(Animes))
      }
    }
  },[Movies])
  
  function getData(){
    // if(Movies && Animes){
    //   return [Movies,setMovies,Animes,setAnimes]
    // }
    // else if(Movies){
    //   return [Movies,setMovies]
    // }
    // else if(Animes){
    //   return [Animes,setAnimes]
    // }
    // else
    //   return []
     if(Movies && Animes){
      if(Movies.length>0 && Animes.length>0)
      return [Movies,setMovies,Animes,setAnimes]
    }
  }
  return (
    <div>
      <MovieContext.Provider value={getData()}>{children}</MovieContext.Provider>
    </div>
  );
};

export default MovieContextProvider;
