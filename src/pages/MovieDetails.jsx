import { useContext, useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

import { FilmContext } from '../context/FilmContext'

import './MovieDetails.css'

function MovieDetails() {

  const { id } = useParams()
  const navigate = useNavigate()

  const { getFilmById, deleteFilm } = useContext(FilmContext)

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

  const handleDelete = async () => {

    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer ce film ?'
    )

    if (confirmation) {
      try {
        await deleteFilm(id)
        navigate('/films')
      } catch (err) {
        setError(err.message)
      }
    }
  }

  if (loading) return <p>Chargement...</p>

  if (error) return <p>{error}</p>

  if (!film) return <p>Film introuvable</p>

  return (
    <main className="details-container">

      <div className="details-card">

        <img
          src={film.affiche}
          alt={film.titre}
        />

        <div className="details-info">

          <h1>{film.titre}</h1>

          <p><strong>Réalisateur :</strong> {film.realisateur}</p>

          <p><strong>Genre :</strong> {film.genre}</p>

          <p><strong>Année :</strong> {film.annee}</p>

          <p><strong>Durée :</strong> {film.duree} minutes</p>

          <p><strong>Note :</strong> ⭐ {film.note}/10</p>

          <div className="details-buttons">

            <Link
              to={`/films/modifier/${film.id}`}
              className="edit-button"
            >
              Modifier
            </Link>

            <button
              onClick={handleDelete}
              className="delete-button"
            >
              Supprimer
            </button>

            <Link to="/films" className="back-button">
              Retour
            </Link>

          </div>

        </div>

      </div>

    </main>
  )
}

export default MovieDetails