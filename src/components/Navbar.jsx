
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎬</span>
          <span>Film<span className="logo-highlight">Zone</span></span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end>
            Accueil
          </NavLink>

          <NavLink to="/films">
            Films
          </NavLink>
        </nav>

        <Link to="/films" className="navbar-button">
          Explorer les films
        </Link>

      </div>
    </header>
  )
}

export default Navbar
