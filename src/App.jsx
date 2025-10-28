import React, { useEffect, useContext,useState } from "react";
import NavBar from "./components/navbar/NavBar";
import "./mediaqueries.css";
import ContentContainer from "./components/movie-anime-container/ContentContainer";
import { MovieContext } from "./components/context/MovieContextProvider";

const App = () => {
 const [isOnline, setIsOnline] = useState(navigator.onLine)
 window.addEventListener('online',()=>{
  setIsOnline(true)
 })
  window.addEventListener('offline',()=>{
  setIsOnline(false)
 })
 if(isOnline){
  return (
    <div className="app-container">
 
      <NavBar />
      <div className="movie-container flex flex-col">
        <ContentContainer flag={"movie"} />
      </div>
      <div className="anime-container">
        <ContentContainer flag={"anime"} />
      </div>
    </div>
  );
 }
 else{
  return <div className="text-white uppercase w-full h-screen text-xl lg:text-4xl flex flex-col justify-center items-center">
    <h1 className="mb-2">(•_•)</h1>
    <h1 className="text-center">No Internet Connection !</h1>
  </div>
 }
  
};

export default App;
