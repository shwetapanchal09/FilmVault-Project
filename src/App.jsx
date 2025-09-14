import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Movies from './components/Movies'
import Watchlist from './components/Watchlist'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Banner from './components/Banner'

function App() {
  const [count, setCount] = useState(0)
let [watchlist,setWatchList]=useState([])


let handleAddToWatchList=(movieObj)=>{
let newWatchList=[...watchlist,movieObj]
localStorage.setItem('movieApp',JSON.stringify(newWatchList))
setWatchList(newWatchList)
console.log(newWatchList)
}


let handleRemoveWatchList=(movieObj)=>{
let filteredWatchList=watchlist.filter((movie)=>{
  return movie.id!=movieObj.id
})
localStorage.setItem('movieApp',JSON.stringify(filteredWatchList))
setWatchList(filteredWatchList)
}

// Retrieve the saved watchlist from localStorage when the component mounts.
// localStorage only stores data as strings and does not automatically update React state.
// So, we use useEffect to load the saved movies once on page load and update the state.
// This ensures that even after a page refresh, the watchlist is restored and displayed.
useEffect(() => {
    let moviesFromLocalStorage = localStorage.getItem('movieApp');
    if (!moviesFromLocalStorage) {
        return; // No movies saved yet
    }
    setWatchList(JSON.parse(moviesFromLocalStorage)); // Convert JSON string back to array and update state
}, []); // Empty dependency array ensures this runs only once on mount
  return (
    <>
      <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<><Banner /> <Movies  handleAddToWatchList={handleAddToWatchList} handleRemoveWatchList={handleRemoveWatchList}  watchlist={watchlist}/></>}/>
   <Route path='/watchlist' element={<Watchlist  watchlist={watchlist} setWatchList={setWatchList} handleRemoveWatchList={handleRemoveWatchList}/>}/>
   
    
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
