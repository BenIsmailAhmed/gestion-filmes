import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { FilmContext } from '../context/FilmContext'
import MovieForm from '../components/MovieForm'

function AddMovie() {

  const { addFilm } = useContext(FilmContext)
  const navigate = useNavigate()

  const handleAdd = async (nouveauFilm) => {

    const film = await addFilm(nouveauFilm)

    navigate(`/films/${film.id}`)
  }

  return (
    <main className="form-container">

      <h1>Ajouter un nouveau film</h1>

      <MovieForm
        onSubmit={handleAdd}
        buttonText="Ajouter le film"
      />

    </main>
  )
}

export default AddMovie