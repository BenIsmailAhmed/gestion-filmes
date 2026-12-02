
import { Link } from 'react-router-dom'
import { useContext, useState } from 'react'
import { FilmContext } from '../context/FilmContext'
import './Movies.css'

function Movies() {

  
  const { films, loading, error } = useContext(FilmContext)



  const [recherche, setRecherche] = useState('')
  const [genreSelectionne, setGenreSelectionne] = useState('Tous')

  // Récupérer les genres disponibles
  const genres = ['Tous', ...new Set(films.map(film => film.genre))]

  // Rechercher et filtrer les films
  const filmsFiltres = films.filter(film => {
    const correspondTitre = film.titre
      .toLowerCase()
      .includes(recherche.toLowerCase())

    const correspondGenre =
      genreSelectionne === 'Tous' ||
      film.genre === genreSelectionne

    return correspondTitre && correspondGenre
  })
  if (loading) {
  return <p>Chargement des films...</p>
}

if (error) {
  return <p>Erreur : {error}</p>
}

  return (
    <main className="movies-container">
      <h1>Notre catalogue de films</h1>
      <p className="movies-description">
        Découvrez notre collection de films.
      </p>
<Link to="/films/ajouter" className="add-button">
  + Ajouter un film
</Link>
      <div className="filters">
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <select
          value={genreSelectionne}
          onChange={(e) => setGenreSelectionne(e.target.value)}
        >
          {genres.map(genre => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {filmsFiltres.length === 0 ? (
        <p className="no-results">
          Aucun film ne correspond à votre recherche.
        </p>
      ) : (
        <div className="movies-grid">
          {filmsFiltres.map(film => (
            <article className="movie-card" key={film.id}>
              <img
                src={film.affiche}
                alt={`Affiche de ${film.titre}`}
              />

              <div className="movie-info">
                <h2>{film.titre}</h2>
                <p>{film.genre}</p>
                <p>{film.annee}</p>
                <p className="movie-rating">
                  ⭐ {film.note}/10
                </p>

                <Link
                  to={`/films/${film.id}`}
                  className="details-button"
                >
                  Voir les détails
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
  
}

export default Movies
