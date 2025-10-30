import React, { useContext,useState } from 'react'
import NavBar from './components/navbar/NavBar'
import ContentContainer from './components/movie-anime-container/ContentContainer'
import { MovieContext } from './components/context/MovieContextProvider'


const App = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  window.addEventListener('online',()=>{
    setIsOnline(true)
  })
   window.addEventListener('offline',()=>{
    setIsOnline(false)
  })

  if(isOnline){
  const [movieData,setMovieData]=useContext(MovieContext)
  const [moviePage, setMoviePage] = useState(false);
   const [resultFlag, setResultFlag] = useState(false)
  return (
    <div className='parent-container h-screen w-full'>
      <NavBar movieData={movieData} setMovieData={setMovieData} setMoviePage={setMoviePage} setResultFlag={setResultFlag}/>
      <ContentContainer resultFlag={resultFlag} moviePage={moviePage} setMoviePage={setMoviePage}/>
    </div>
  )
  }
  else{
    return (
      <div className='h-screen w-full flex flex-col justify-center items-center'>
        <h3 className='text-4xl text-white mb-4'>( ͡• ͜ʖ ͡• )</h3>
        <h1 className='text-xl lg:text-3xl text-white'>NO INTERNET CONNECTION !!</h1>
        <button onClick={()=>{
            window.location.reload()
        }} className='py-1 px-3 bg-blue-400 rounded-sm cursor-pointer active:scale-95'>Retry</button>
      </div>
    )
  }
}

export default App