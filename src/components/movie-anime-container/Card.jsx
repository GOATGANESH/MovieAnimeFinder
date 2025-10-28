import React from "react";

const Card = ({ data, flag, setSearchMovie }) => {
  const movieHandler = (e) => {
    setSearchMovie(data.imdbID);
  };
  return (
    <div
      onClick={(e) => {
        movieHandler(e);
      }}
      id="card"
      className="card  cursor-pointer hover:bg-[#181717] pb-2 mx-2 shrink-0 rounded-lg lg:w-[230px] w-[200px]   h-[350px] text-white flex flex-col justify-end"
    >
      <div className=" card-image w-full h-4/5 p-1 flex justify-center rounded-lg overflow-hidden ">
        <img
          id="movie-image"
          src={flag == "movie" ? data.Poster : data.images.jpg.image_url}
          alt={data.Title}
          className="h-full w-full object-top object-contain rounded-lg "
          onError={(e) => {
    e.target.onerror = null; 
    e.target.src = "https://media.istockphoto.com/id/1396814518/vector/image-coming-soon-no-photo-no-thumbnail-image-available-vector-illustration.jpg?s=612x612&w=0&k=20&c=hnh2OZgQGhf0b46-J2z7aHbIWwq8HNlSDaNp2wn_iko=";
  }}
        />
      </div>
      <div className="card-desc w-full h-1/5 p-1 ">
        <p className="text-md movie-title text-center">
          {flag === "movie" ? data.Title : data.title}
        </p>
        <p className="text-center">View Details ...</p>
        {/* <p className='font-bold text-center '>{flag=="movie"? " Year - "+ data.Year : "Episodes - "+data.episodes}</p> */}
      </div>
    </div>
  );
};

export default Card;
