import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartCount,
    isCartOpen,
    toggleCart,
    clearCart,
  } = useCart();

  const handleCheckout = () => {
    alert("Merci pour votre achat! Votre commande a été confirmée.");
    clearCart();
    toggleCart();
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay" onClick={toggleCart}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h4>Mon Panier ({getCartCount()})</h4>
          <button className="btn-close" onClick={toggleCart}></button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-cart-x fs-1 text-muted"></i>
              <p className="mt-3 text-muted">Votre panier est vide</p>
              <Link to="/" className="btn btn-primary" onClick={toggleCart}>
                Parcourir les livres
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item mb-3 p-3 border rounded">
                <div className="d-flex gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: "60px", height: "80px", objectFit: "cover" }}
                    className="rounded"
                  />
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.title}</h6>
                    <p className="text-muted mb-2 small">{item.author}</p>
                    <p className="text-primary fw-bold mb-2">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-sm btn-danger ms-auto"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer p-3 border-top">
            <div className="d-flex justify-content-between mb-3">
              <strong>Total:</strong>
              <strong className="text-primary fs-5">
                ${getCartTotal().toFixed(2)}
              </strong>
            </div>
            <button
              className="btn btn-success w-100 mb-2"
              onClick={handleCheckout}
            >
              <i className="bi bi-check-circle me-2"></i>
              Confirmer l'achat
            </button>
            <button
              className="btn btn-outline-danger w-100"
              onClick={clearCart}
            >
              Vider le panier
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1050;
          display: flex;
          justify-content: flex-end;
        }
        .cart-sidebar {
          width: 400px;
          max-width: 100%;
          background: white;
          height: 100%;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .cart-header {
          padding: 1rem;
          border-bottom: 1px solid #dee2e6;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }
        .cart-footer {
          background: #f8f9fa;
        }
      `}</style>
    </div>
  );
}

export default Cart;
