import { createContext, useState, useEffect } from 'react'

export const FilmContext = createContext()
const API_URL = 'http://localhost:3000/movies'  // remplace par la bonne route


export function FilmProvider({ children }) {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Récupérer tous les films
  const fetchFilms = async () => {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Erreur lors du chargement des films')
      }

      const data = await response.json()
      setFilms(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFilms()
  }, [])

  // Récupérer un film par son id
  const getFilmById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`)

    if (!response.ok) {
      throw new Error('Film introuvable')
    }

    return await response.json()
  }

  // Ajouter un film
  const addFilm = async (nouveauFilm) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nouveauFilm)
    })

    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du film")
    }

    const filmAjoute = await response.json()
    await fetchFilms()

    return filmAjoute
  }

  // Modifier un film
  const updateFilm = async (id, filmModifie) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(filmModifie)
    })

    if (!response.ok) {
      throw new Error('Erreur lors de la modification du film')
    }

    await fetchFilms()
  }

  // Supprimer un film
  const deleteFilm = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error('Erreur lors de la suppression du film')
    }

    await fetchFilms()
  }

  return (
    <FilmContext.Provider
      value={{
        films,
        setFilms,
        loading,
        error,
        fetchFilms,
        getFilmById,
        addFilm,
        updateFilm,
        deleteFilm
      }}
    >
      {children}
    </FilmContext.Provider>
  )
}