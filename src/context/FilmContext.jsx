import { createContext, useState } from 'react'
import filmsInitiaux from '../data/films'

// 1. Création du contexte
export const FilmContext = createContext()

// 2. Création du Provider
export function FilmProvider({ children }) {

  // 3. État partagé des films
  const [films, setFilms] = useState(filmsInitiaux)

  return (
    <FilmContext.Provider value={{ films, setFilms }}>
      {children}
    </FilmContext.Provider>
  )
}
