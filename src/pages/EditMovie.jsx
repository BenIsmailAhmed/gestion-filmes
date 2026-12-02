import { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { FilmContext } from '../context/FilmContext'
import MovieForm from '../components/MovieForm'

function EditMovie() {

  const { id } = useParams()
  const navigate = useNavigate()

  const { getFilmById, updateFilm } = useContext(FilmContext)

  const [film, setFilm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const chargerFilm = async () => {
      try {
        const data = await getFilmById(id)
        setFilm(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    chargerFilm()

  }, [id, getFilmById])

  const handleUpdate = async (filmModifie) => {

    await updateFilm(id, filmModifie)

    navigate(`/films/${id}`)
  }

  if (loading) return <p>Chargement...</p>

  if (error) return <p>{error}</p>

  return (
    <main className="form-container">

      <h1>Modifier le film</h1>

      <MovieForm
        initialData={film}
        onSubmit={handleUpdate}
        buttonText="Enregistrer les modifications"
      />

    </main>
  )
}

export default EditMovie