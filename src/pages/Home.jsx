
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <main className="home">

      <section className="hero-section">

        <div className="hero-content">
          <span className="hero-label">
            BIENVENUE DANS FILMZONE
          </span>

          <h1>
            Découvrez le monde
            <span> du cinéma</span>
          </h1>

          <p>
            Explorez notre catalogue de films,
            découvrez vos prochaines histoires
            préférées et gérez votre collection
            cinématographique.
          </p>

          <Link to="/films" className="hero-button">
            Découvrir les films →
          </Link>
        </div>

        <div className="hero-decoration">
          <span>🎬</span>
        </div>

      </section>

      <section className="home-info">
        <h2>Votre cinéma, à portée de clic</h2>

        <p>
          Consultez les films, recherchez vos titres préférés
          et découvrez les informations de chaque film.
        </p>
      </section>

    </main>
  )
}

export default Home
