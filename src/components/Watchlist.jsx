import { useEffect, useState } from "react";
import  genre from '../utility/Genre'

function Watchlist({ watchlist, setWatchList ,handleRemoveWatchList}) {
  const [search, setSearch] = useState("");
  const [genreList,setGenreList]=useState(['All Genre'])
  const [currGenre,setcurrGen]=useState('All Genre')
  let handleSearch = (e) => {
    setSearch(e.target.value);
  };

  // keep selected genre blue and others grey
  let handleGenreActive=(genre)=>{
setcurrGen(genre)
  }

  // sort in ascending and descending based on ratings

  let sortAscending = () => {
   let sortAscend= watchlist.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
     
    });
     setWatchList([...sortAscend])
  };

  let sortDescending = () => {
    let sortDescend=watchlist.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
     setWatchList([...sortDescend])
  };

  useEffect(()=>{
    let temp=watchlist.map((movieObj)=>{
      return genre[movieObj.genre_ids[0]]
    })
    // to get only unique value of genre  ( means no more than one time like horror , horror , anime , anime , anime )
    temp=new Set(temp)
    setGenreList(['All Genre',...temp])
    console.log(temp)
  },[watchlist]) // render after every watchlist changes 
  return (
    <>
      <div className="flex justify-center flex-wrap m-4">

      {genreList.map((genre)=>{
      return <div  onClick={()=>handleGenreActive(genre)}  className={currGenre==genre?"flex justify-center mx-4 h-[3rem] w-[9rem] cursor-pointer bg-blue-400 rounded-xl text-white font-bold items-center mx-4":"flex justify-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl mx-4 cursor-pointer text-white font-bold items-center"}>
          {genre}
        </div>
        })}
      </div>
      <div className="flex justify-center">
        <input
          type="text"
          onChange={handleSearch}
          value={search}
          placeholder="search movies"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
        />
      </div>
      <div className=" overflow-hiddern rounded-lgborder border-gray-200 m-8">
        <table className="w-full text-gray-700 text-center">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div className="p-4" onClick={sortAscending}>
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-4">Ratings</div>
                <div className="p-4" onClick={sortDescending}>
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchlist.filter((movieObj)=>{
if(currGenre==='All Genre'){
  return true;
}else{
  return genre[movieObj.genre_ids[0]]==currGenre;
}
            })
              .filter((movieObj) => {
                return movieObj.title
                  .toLowerCase()
                  .includes(search.toLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      <img
                        className="h-[6rem] w-[6rem]"
                        src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`}
                        alt=""
                      />
                      <div className="mx-10">{movieObj.title}</div>
                    </td>
                    <td>{movieObj.vote_average}</td>
                    <td>{movieObj.popularity}</td>
                    <td>{genre[movieObj.genre_ids[0]]}</td>
                    <td onClick={()=>handleRemoveWatchList(movieObj)} className="text-red-800 cursor-pointer">Delete</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
