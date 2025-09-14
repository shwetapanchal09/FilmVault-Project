import React from 'react'

function MovieCart({movieObj,poster_path,name,handleAddToWatchList,handleRemoveWatchList,watchlist}) {
  function doesContain(movieObj){
for(let i=0 ; i<watchlist.length ;i++){
  // if movie is already present in watchlist , it should return true 
if(watchlist[i].id==movieObj.id){
  return true
}
}
// if movie is not pressent in watchlist , it should return false
return false
  }
  return (

    
    <div  className='h-[40vh] w-[150px] bg-center bg-cover rounded-xl hover:scale-110  flex flex-col justify-between items-end duration-300 hover:cursor-pointer'   style={ {backgroundImage:`url(https://image.tmdb.org/t/p/original/${poster_path})`}}>


{/* so here we are using ternary operator -- if doesContain returns true , it means movie is already presnt -- so we will show cross icon  to delete from watchlist functionality , else it will show emoji to add in watchlist */}
{doesContain(movieObj)?
<div onClick={()=>handleRemoveWatchList(movieObj)} className='m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60'>		&#10062; </div>
:
<div onClick={()=>handleAddToWatchList(movieObj)} className='m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60'>
          &#128525;

        </div>
}
        
        <div className='text-white text-xl w-full p-2 text-center mt-[170px] bg-gray-900/60'>{name}</div>

    </div>
  )
}

export default MovieCart