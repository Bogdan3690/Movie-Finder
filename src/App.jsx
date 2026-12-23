
import { Link, Navigate, Route, Routes } from 'react-router'
import './App.css'
import { Home } from './pages/Home'
import { Movies } from './pages/Movies'
import { MoviesDetails } from './pages/MoviesDetails'
import { Cast } from './Components/Cast'
import { Reviews } from './Components/Reviews'

function App() {

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
      </nav>
      <Routes>
        <Route path="/" element={ <Home /> }/>
        <Route path="/movies" element={ <Movies/> }/>

        <Route path="/movies/:movieId" element={ <MoviesDetails/> }>
          <Route path="cast" element={ <Cast /> }/>
          <Route path="reviews" element={ <Reviews /> }/>
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
