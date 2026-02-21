import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { getCartCount, toggleCart } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        {isAuthenticated ? (
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
            <i className="bi bi-book-half fs-4"></i>
            Bibliothèque Numérique
          </Link>
        ) : (
          <span className="navbar-brand d-flex align-items-center gap-2">
            <i className="bi bi-book-half fs-4"></i>
            Bibliothèque Numérique
          </span>
        )}

        <div className="d-flex align-items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="btn btn-outline-light">
                <i className="bi bi-person-circle me-1"></i>
                <span className="d-none d-md-inline">{user?.nom} {user?.prenom}</span>
              </Link>
              <button
                className="btn btn-outline-light position-relative"
                onClick={toggleCart}
              >
                <i className="bi bi-cart3 fs-5"></i>
                {getCartCount() > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {getCartCount()}
                  </span>
                )}
              </button>
              <button className="btn btn-outline-danger" onClick={logout}>
                <i className="bi bi-box-arrow-right"></i>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">
                <i className="bi bi-box-arrow-in-right me-1"></i>
                Connexion
              </Link>
              <Link to="/register" className="btn btn-success">
                <i className="bi bi-person-plus me-1"></i>
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
