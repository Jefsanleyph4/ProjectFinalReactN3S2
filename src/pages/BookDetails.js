import { useParams, Link } from "react-router-dom";
import books from "../data/books";
import { useCart } from "../context/CartContext";

function BookDetails() {
const { id } = useParams();
const { addToCart, cart } = useCart();

// Recherche du livre par ID (conversion explicite en nombre)
const book = books.find((b) => b.id === Number(id));

// Gestion si le livre n'existe pas
if (!book) {
    return (
    <div className="container mt-5 text-center">
        <h3 className="text-danger">📕 Livre introuvable</h3>
        <p>Le livre que vous recherchez n'existe pas ou a été supprimé.</p>
        <Link to="/" className="btn btn-primary mt-3">
        ⬅ Retour à l'accueil
        </Link>
    </div>
    );
}

const isInCart = cart.some((item) => item.id === book.id);

return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">

        {/* Image du livre */}
        <div className="col-md-4 text-center p-3">
            <img
            src={book.image}
            alt={`Couverture du livre ${book.title}`}
            className="img-fluid rounded"
            style={{ maxHeight: "400px", objectFit: "cover" }}
            />
        </div>

        {/* Détails du livre */}
        <div className="col-md-8">
            <div className="card-body">

            <h2 className="card-title mb-3">
                {book.title}
            </h2>

            <p className="mb-1">
                <strong>Auteur :</strong> {book.author}
            </p>

            <p className="mb-1">
                <strong>Année de publication :</strong> {book.year}
            </p>

            <p className="mb-3">
                <strong>Catégorie :</strong>
                <span className="badge bg-primary ms-2">
                {book.category}
                </span>
            </p>

            <div className="mb-3">
                <strong>Prix :</strong>
                <span className="badge bg-success ms-2 fs-5">
                    ${book.price.toFixed(2)}
                </span>
            </div>

            <hr />

            {/* Résumé complet */}
            <h5 className="mt-3">
                <i className="bi bi-book me-2"></i> Résumé
            </h5>
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
                {book.description}
            </p>

            <div className="d-flex gap-3 mt-4">
                <Link to="/" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left"></i> Retour à la bibliothèque
                </Link>
                <button
                    className={`btn ${isInCart ? 'btn-success' : 'btn-primary'}`}
                    onClick={() => addToCart(book)}
                >
                    <i className="bi bi-cart-plus me-2"></i>
                    {isInCart ? 'Ajouter un autre exemplaire' : 'Ajouter au panier'}
                </button>
            </div>

            </div>
        </div>
        </div>
      </div>
    </div>
);
}

export default BookDetails;
