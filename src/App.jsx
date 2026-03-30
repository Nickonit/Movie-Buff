import React, { useEffect } from 'react'
import { useState } from 'react'
import Search from './components/Search'
import Card from './components/Card'
import Pagination from './components/Pagination'
import { useDebounce } from 'react-use';

const API_ENDPOINT= "https://api.themoviedb.org/3"
const MY_API_TOKEN = import.meta.env.VITE_API_KEY
const options = {
  method: 'GET',
  headers: {
      accept: 'application/json',
      Authorization: `Bearer ${MY_API_TOKEN}`    
  }
}

const App = () => {
  const [searchText, setSearchText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [ debounceSearch, setDebounceSearch ] = useState("");

  useDebounce(() => setDebounceSearch(searchText), 1000, [searchText])

  let fetchData = async () => {
    setIsLoading(true)
    setErrorMessage("")
    try{
      const endpoint = debounceSearch ? `${API_ENDPOINT}/search/movie?query=${encodeURIComponent(searchText)}&page=${currentPage}` 
      : `${API_ENDPOINT}/discover/movie?sort_by=popularity.desc&page=${currentPage}`;
      let response = await fetch(endpoint, options);

     if(response.success){
      throw new Error('Failed to fetch movies.');
     }
     const data = await response.json();
     setTotalPages(data.total_pages > 500 ? 500 : data.total_pages);
     setMovieList(data.results);
    }catch(error){
      console.log(`error fetching Data: ${error}`)
      setErrorMessage("Error to fetching movies Please try again later.")
    }finally{
      setIsLoading(false)
    }
}

  useEffect(() => {
    fetchData()
  }, [currentPage, debounceSearch])

  useEffect(() => {
    setCurrentPage(1);
  }, [debounceSearch]);


  return (
    <main>
        <div className='pattern'/>
          <div className= 'wrapper'>
            <header>
              <img src='./hero.png' alt='Hero'/>
              <h1>Your Next Favorite <span className='text-gradient'>Movie</span> Starts Here</h1>
              <Search searchText = {searchText} setSearchText = { setSearchText }/>
            </header>
           <section className='all-movies'>
            <h2 className='mt-[20px]'>All Movies</h2>
            {isLoading ? (<p className='text-white'>Loading...</p>) : 
            errorMessage ? (<p className = "text-red-500">{ errorMessage }</p>) :
            (
              <ul>
                { movieList.map((movie) => (
                  <Card key = { movie.id } movie = { movie } />
                ))}
              </ul>
            )}
          
           </section>
           {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
          </div>
    </main>
  )
}

export default App