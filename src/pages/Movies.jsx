import { Link, useLocation, useNavigate, } from "react-router";
import fetchMovies from "../services/api";
import { useEffect, useState } from "react";
import { MoviesDetails } from "./MoviesDetails";

export const Movies = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);


  const navigate = useNavigate();
const location = useLocation();


  const searchParams = new URLSearchParams(location.search);
const q = searchParams.get("query");

  const handleSubmit =  (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    navigate(`/movies?query=${query}`);
  };

  useEffect(() => {
    if (!q) return;

    const getMovies = async () => {
      try {
        const data = await fetchMovies(q);
        setMovies(data.results);
      } catch (error) {
        console.log(error);
      }
    };

    getMovies();
  }, [q]);

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

 <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
};
