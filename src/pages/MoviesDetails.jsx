import { Link, Outlet, useParams } from "react-router";
import { useState, useEffect } from "react";
import { fetchMovieDetails } from "../services/api";

export const MoviesDetails = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      try {
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (error) {
        console.log(error);
      }
    };

    getMovie();
  }, [movieId]);

  if (!movie) return <p>Loading...</p>;

  return (
    <main>
         <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <h1>
        {movie.title} ({movie.release_date?.slice(0, 4)})
      </h1>

      <p>User Score: {Math.round(movie.vote_average * 10)}%</p>

      <h1>Overview</h1>
      <p>{movie.overview}</p>

      <h1>Genre</h1>
      <p>{movie.genres?.map((genre) => genre.name).join(", ")}</p>

      <p>Additional information</p>
      <Link to="cast">Cast</Link>
      <Link to="reviews">Reviews</Link>

      <Outlet />
    </main>
  );
};