import './Footer.css'
function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} FilmZone.
        Tous droits réservés.
      </p>
      <p>Votre univers cinématographique.</p>
    </footer>
  )
}

export default Footer
