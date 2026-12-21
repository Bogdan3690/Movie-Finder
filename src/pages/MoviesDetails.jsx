import { Outlet } from "react-router"

export const MoviesDetails = () => {
  return (
    <main>
        <p>Film</p>
        <p>Additional information</p>
        <Link to="cast">Cast</Link>
        <Link to="reviews">Reviews</Link>
        <Outlet/>
    </main>
);
};