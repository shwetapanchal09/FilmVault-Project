import React, { useEffect, useState } from 'react'
import MovieCart from './MovieCart'
import axios from 'axios';
import Pagination from './Pagination';

function Movies({handleAddToWatchList,handleRemoveWatchList,watchlist}) {
  const [pageNo,setPageNo]=useState(1)
  const [movie,setMovie]=useState([])
  useEffect(()=>{
axios.get(`https://api.themoviedb.org/3/movie/now_playing?api_key=61e469dd30e2fed8226d1c860f0e3f1f&language=en-US&page=${pageNo}`).then(function(res){
  setMovie(res.data.results)
})
},[pageNo])


const handlePrev=()=>{
  if(pageNo===1){
    setPageNo(pageNo)
  }
  else{
  setPageNo(pageNo-1)
  }
}

const handleNext= ()=>{
  setPageNo(pageNo+1)
}
  return (
    <div className='p-5'>
    <div className='text-2xl m-5 font-bold text-center'>Trending Movies</div>
    <div className='flex flex-row flex-wrap gap-8 justify-around'> 
 
 {movie.map((movieObj)=>{
   return <MovieCart key={movieObj.id} movieObj={movieObj} poster_path={movieObj.poster_path} name={movieObj.original_title} handleAddToWatchList={handleAddToWatchList} handleRemoveWatchList={handleRemoveWatchList} watchlist={watchlist}/>
 })}
    </div>
    <Pagination pageNo={pageNo} handlePrev={handlePrev} handleNext={handleNext}/>
  </div>
  )
}

export default Movies
