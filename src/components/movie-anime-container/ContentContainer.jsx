import React, { useContext, useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import MovieContextProvider, {
  MovieContext,
} from "../context/MovieContextProvider";
import Card from "./Card";
import SearchField from "../navbar/SearchField";
import MovieDetail from "../movie-details/MovieDetail";
const ContentContainer = (props) => {
  const data = useContext(MovieContext);
  const [searchMovie, setSearchMovie] = useState(null);
  const [movieData, setMovieData] = useState([]);
  const [animeData, setAnimeData] = useState([]);

  useEffect(() => {
    if (data != undefined) {
      setMovieData(data[0]);
      setAnimeData(data[2]);
    }
  }, [data]);

  // useEffect(() => {
  //   console.log(movieData);
  // }, [movieData]);

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },

      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  if (props.flag == "movie") {
    return (
      <div className=" w-full py-2 h-full">
        <div className="w-3/4 lg:w-5/6 m-auto">
          <div className="mt-7 border-b-2 border-white py-3">
            <div className="flex lg:flex-row flex-col justify-between mb-3">
              <div className="flex gap-3">
                <h1 className="title text-xl lg:text-4xl">Browse Movies </h1>
              </div>
              <SearchField
                setMovieData={setMovieData}
                setSearchMovie={setSearchMovie}
                flag={"movie"}
              />
            </div>
            {searchMovie == null ? (
              <Slider {...settings}>
                {movieData != undefined
                  ? movieData.map((m, i) => {
                      return (
                        <Card
                          key={i}
                          flag={props.flag}
                          data={m}
                          setSearchMovie={setSearchMovie}
                        />
                      );
                    })
                  : <div className="text-white text-md w-full">404 | Movie Not Found!</div>}
              </Slider>
            ) : (
              <MovieDetail
                setSearchMovie={setSearchMovie}
                movieId={searchMovie}
              />
            )}
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className=" w-full h-full">
        <div className="w-3/4 lg:w-5/6 m-auto">
          <div className="mt-7">
            <div className="flex lg:flex-row flex-col justify-between mb-3">
              <h1 className="title text-xl lg:text-4xl">Browse Animes </h1>
              <SearchField flag={"anime"} />
            </div>
            <Slider {...settings}>
              {animeData.map((a, i) => {
                return <Card key={i} flag={props.flag} data={a} />;
              })}
            </Slider>
          </div>
        </div>
      </div>
    );
  }
};

export default ContentContainer;
