
import { Route, Routes } from 'react-router'
import './App.css'

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={ <Home /> }/>
        <Route path="/movies" element={ <Movies/> }/>
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/not-found"/>
      </Routes>
    </div>
  )
}

export default App
