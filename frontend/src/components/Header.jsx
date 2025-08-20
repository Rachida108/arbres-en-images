import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo-cream.webp";
import { useAuth } from "../context/useAuth";
import SearchSpeciesSelect from "./SearchSpeciesSelect";

const Header = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  return (
    <header className="site-header">
      <div className="header-content">
        <div className="title-subtitle">
          <Link to="/" className="logo-container">
            <img src={logo} alt="Logo Arbres en Images" className="logo" />
            <h1 className="site-title">Arbres en Images</h1>
          </Link>
          <span className="site-subtitle">
            Banque d'images d'arbres collaborative
          </span>
        </div>

        {/* Burger icon visible on small screens */}
        <button className="burger-menu" onClick={toggleMenu} aria-label="Menu">
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <ul>
            {user && user.name ? (
              <>
                <li>Bienvenue, {user.name}</li>
                <li>
                  <Link to={user.role === "admin" ? "/admin" : "/user"}>
                    Mon tableau de bord
                  </Link>
                </li>
                <li>
                  <Link to="/logout">Déconnexion</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/signup">Inscription</Link>
                </li>
                <li>
                  <Link to="/login">Connexion</Link>
                </li>
              </>
            )}
          </ul>
        </nav>

        <SearchSpeciesSelect />
      </div>
    </header>
  );
};

export default Header;
