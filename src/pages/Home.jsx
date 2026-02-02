import { useEffect, useState } from "react";
import { searchMovies } from "../services/omdbApi";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { useNavigate } from "react-router-dom";

import { useLocation } from "react-router-dom";





export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("conjuring");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  


  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const fetchMovies = async (searchText = query) => {
    try {
      setError("");
      const data = await searchMovies(searchText, page, type);
      setMovies(data.Search);
      setTotalPages(Math.ceil(data.totalResults /10));
      setQuery(searchText);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    }
  };
  useEffect(() => {
  const params = new URLSearchParams(location.search);
  const selectedType = params.get("type") || "";

  setType(selectedType);
  setPage(1); // reset pagination
}, [location.search]);


  useEffect(() => {
    fetchMovies();
  }, [page, type]);

  return (
    <div className="p-6">
      <div>
  

  <div className="p-6">

    <SearchBar onSearch={fetchMovies} type={type} setType={setType} />

    {error && <p className="text-red-500">{error}</p>}

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
  {movies.slice(0, 8).map((movie) => (
    <MovieCard key={movie.imdbID} movie={movie} />
  ))}
</div>



    

    {movies.length > 0 && (
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    )}

  </div>
</div>
{/* 
      <SearchBar onSearch={fetchMovies} type={type} setType={setType} />

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map((movie,index) => (
   <MovieCard key={movie.imdbID + index} movie={movie}/>
))}

      
      </div>

      {movies.length > 0 && (
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      )} */}
    </div>
  );
}
