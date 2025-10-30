import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContextProvider";

const Button = (props) => {
  const [movieData,setMovieData,counter,setCounter]=useContext(MovieContext)
 
  const slideHandler=()=>{
    props.setMoviePage(false)
      if(props.val=="Previous"){
          setCounter.setCounter(c=>c==0?0:c-1)
      }
      else{
         setCounter.setCounter(c=>c==(Math.round(movieData.length/14))-1?0:c+1) 
      }
  }
  return (
    <button onClick={slideHandler}  className="py-1 cursor-pointer px-2 text-xs active:scale-95 bg-amber-500 text-black rounded-xs">
      <span>
        {props.val == "Previous" ? (
          <h3>
            <ChevronLeft />
          </h3>
        ) : (
          <h3>
            <ChevronRight />
          </h3>
        )}
      </span>
    </button>
  );
};

export default Button;
