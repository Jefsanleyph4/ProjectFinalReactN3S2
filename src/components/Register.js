import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import books from "../data/books";

function Register() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const categories = [...new Set(books.map(book => book.category))].sort();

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

    if (!nom || !prenom || !email || !password || !confirmPassword) {
      setError("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (selectedCategories.length === 0) {
      setError("Veuillez sélectionner au moins une catégorie");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Veuillez entrer une adresse email valide");
      return;
    }

    const result = register({ 
      nom, 
      prenom, 
      email, 
      password, 
      categories: selectedCategories
    });
    
    if (result.success) {
      navigate("/login");
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">
                <i className="bi bi-person-plus me-2"></i>
                Inscription
              </h3>
              
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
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
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Mot de passe *</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Au moins 6 caractères"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirmation du mot de passe *</label>
                  <input
                    type="password"
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirmez votre mot de passe"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Catégories de livres préférées * (Sélectionnez jusqu'à 5)
                  </label>
                  <div className="row">
                    {categories.map((cat) => (
                      <div className="col-6 col-md-4 mb-2" key={cat}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`cat-${cat}`}
                            checked={selectedCategories.includes(cat)}
                            onChange={() => handleCategoryChange(cat)}
                            disabled={!selectedCategories.includes(cat) && selectedCategories.length >= 5}
                          />
                          <label className="form-check-label" htmlFor={`cat-${cat}`}>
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
                
                <button type="submit" className="btn btn-success w-100">
                  <i className="bi bi-person-plus me-2"></i>
                  S'inscrire
                </button>
              </form>
              
              <div className="text-center mt-3">
                <small className="text-muted">
                  Déjà inscrit ? <Link to="/login">Connectez-vous</Link>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
