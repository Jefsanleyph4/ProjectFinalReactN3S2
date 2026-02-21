import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import books from "../data/books";

function Profile() {
  const { user, isAuthenticated, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const categories = [...new Set(books.map(book => book.category))].sort();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (user) {
      setNom(user.nom || "");
      setPrenom(user.prenom || "");
      setSelectedCategories(user.categories || []);
    }
  }, [user, isAuthenticated, navigate]);

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(cat => cat !== category);
      } else {
        if (prev.length < 5) {
          return [...prev, category];
        }
        return prev;
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!nom || !prenom) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (password && password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (password && password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    const updatedData = {
      nom,
      prenom,
      categories: selectedCategories
    };

    if (password) {
      updatedData.password = password;
    }

    updateUser(updatedData);
    setSuccess("Profil mis à jour avec succès");
    setPassword("");
    setConfirmPassword("");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>
                  <i className="bi bi-person-circle me-2"></i>
                  Mon Profil
                </h3>
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Déconnexion
                </button>
              </div>

              <div className="alert alert-info mb-4">
                <i className="bi bi-info-circle me-2"></i>
                Connecté en tant que: <strong>{user.email}</strong>
              </div>
              
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Nom *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="Votre nom"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Prénom *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={prenom}
                      onChange={(e) => setPrenom(e.target.value)}
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email (non modifiable)</label>
                  <input
                    type="email"
                    className="form-control"
                    value={user.email || ""}
                    disabled
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Nouveau mot de passe (laisser vide pour garder l'actuel)</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nouveau mot de passe"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirmation du mot de passe</label>
                  <input
                    type="password"
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirmez le mot de passe"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Catégories de livres préférées (Sélectionnez jusqu'à 5)
                  </label>
                  <div className="row">
                    {categories.map((cat) => (
                      <div className="col-6 col-md-4 mb-2" key={cat}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`cat-edit-${cat}`}
                            checked={selectedCategories.includes(cat)}
                            onChange={() => handleCategoryChange(cat)}
                            disabled={!selectedCategories.includes(cat) && selectedCategories.length >= 5}
                          />
                          <label className="form-check-label" htmlFor={`cat-edit-${cat}`}>
                            {cat}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                  <small className="text-muted">
                    Catégories sélectionnées: {selectedCategories.length}/5
                  </small>
                </div>
                
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-grow-1">
                    <i className="bi bi-check-lg me-2"></i>
                    Enregistrer les modifications
                  </button>
                  <Link to="/" className="btn btn-secondary">
                    Retour à la bibliothèque
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
