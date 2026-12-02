
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import AddMovie from './pages/AddMovie'
import EditMovie from './pages/EditMovie'
import NotFound from './pages/NotFound'

function App() {

  return (
    <>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/films" element={<Movies />} />

        <Route path="/films/ajouter" element={<AddMovie />} />

        <Route path="/films/modifier/:id" element={<EditMovie />} />

        <Route path="/films/:id" element={<MovieDetails />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

      <Footer />

    </>
  )
}

export default App