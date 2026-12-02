import { useState } from 'react'
import './MovieForm.css'

function MovieForm({ initialData, onSubmit, buttonText }) {

  const [form, setForm] = useState({
    titre: initialData?.titre || '',
    realisateur: initialData?.realisateur || '',
    genre: initialData?.genre || '',
    annee: initialData?.annee || '',
    duree: initialData?.duree || '',
    note: initialData?.note || '',
    affiche: initialData?.affiche || ''
  })

  const [error, setError] = useState('')

  // Modifier les valeurs des champs
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })
  }

  // Valider et envoyer le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault()

    const anneeActuelle = new Date().getFullYear()

    if (!form.titre.trim() || !form.realisateur.trim()) {
      setError('Le titre et le réalisateur sont obligatoires.')
      return
    }

    if (Number(form.annee) < 1888 ||
        Number(form.annee) > anneeActuelle) {
      setError('Année invalide.')
      return
    }

    if (Number(form.duree) <= 0) {
      setError('La durée doit être positive.')
      return
    }

    if (Number(form.note) < 0 || Number(form.note) > 10) {
      setError('La note doit être comprise entre 0 et 10.')
      return
    }

    try {
      setError('')

      await onSubmit({
        ...form,
        annee: Number(form.annee),
        duree: Number(form.duree),
        note: Number(form.note)
      })

    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>

      <h2>{buttonText}</h2>

      {error && <p className="error-message">{error}</p>}

      <label>Titre :</label>
      <input
        type="text"
        name="titre"
        value={form.titre}
        onChange={handleChange}
        required
      />

      <label>Réalisateur :</label>
      <input
        type="text"
        name="realisateur"
        value={form.realisateur}
        onChange={handleChange}
        required
      />

      <label>Genre :</label>
      <select
        name="genre"
        value={form.genre}
        onChange={handleChange}
        required
      >
        <option value="">Choisir un genre</option>
        <option value="Action">Action</option>
        <option value="Aventure">Aventure</option>
        <option value="Comédie">Comédie</option>
        <option value="Drame">Drame</option>
        <option value="Romance">Romance</option>
        <option value="Science-fiction">Science-fiction</option>
        <option value="Thriller">Thriller</option>
        <option value="Animation">Animation</option>
        <option value="Horreur">Horreur</option>
      </select>

      <label>Année :</label>
      <input
        type="number"
        name="annee"
        min="1888"
        max={new Date().getFullYear()}
        value={form.annee}
        onChange={handleChange}
        required
      />

      <label>Durée (minutes) :</label>
      <input
        type="number"
        name="duree"
        min="1"
        value={form.duree}
        onChange={handleChange}
        required
      />

      <label>Note :</label>
      <input
        type="number"
        name="note"
        min="0"
        max="10"
        step="0.1"
        value={form.note}
        onChange={handleChange}
        required
      />

      <label>Affiche (URL) :</label>
      <input
        type="url"
        name="affiche"
        value={form.affiche}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {buttonText}
      </button>

    </form>
  )
}

export default MovieForm