import { useEffect, useState } from "react";
import booksData from "../data/books";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import { Link } from "react-router-dom";
import { truncateText } from "../utils/textUtils";
import { useCart } from "../context/CartContext";


function BookList() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const { addToCart, cart } = useCart();

  useEffect(() => {
    setBooks(booksData);
  }, []);

  // Extraire les catégories uniques
  const categories = [
    ...new Set(booksData.map((book) => book.category))
  ];

  // Filtrage combiné
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  const isInCart = (bookId) => {
    return cart.some((item) => item.id === bookId);
  };

  return (
    <>
      {/* Recherche + Filtre sur la même ligne */}
      <div className="row mb-4">
        <div className="col-md-8 mb-2">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>

        <div className="col-md-4 mb-2">
          <CategoryFilter
            category={category}
            setCategory={setCategory}
            categories={categories}
          />
        </div>
      </div>

      {/* Liste des livres */}
      <div className="row">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div className="col-md-4 mb-4" key={book.id}>
              <div className="card book-card h-100">
                <img
                  src={book.image}
                  className="card-img-top"
                  alt={book.title}
                />

                <div className="card-body">
                  <h5 className="card-title">{book.title}</h5>
                  <p className="card-text">
                    <strong>Auteur :</strong> {book.author}
                  </p>
                  <p className="card-text text-muted">
                    {truncateText(book.description, 15)}
                  </p>
                  
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-success fs-6">
                      ${book.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="d-flex gap-2">
                    <Link
                      to={`/book/${book.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      Détails
                    </Link>
                    <button
                      className={`btn btn-sm ${isInCart(book.id) ? 'btn-success' : 'btn-primary'}`}
                      onClick={() => addToCart(book)}
                    >
                      <i className="bi bi-cart-plus me-1"></i>
                      {isInCart(book.id) ? 'Dans le panier' : 'Ajouter'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">
            Aucun livre trouvé.
          </p>
        )}
      </div>
    </>
  );
}

export default BookList;
