import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <main>
      <h1>Trending Today</h1>
      <Link to="/movies">Search movies</Link>
    </main>
  );
};