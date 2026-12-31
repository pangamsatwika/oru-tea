import { useState } from 'react';
import './Cart.css';

function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckoutSuccess,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 && subtotal < 250 ? 25 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onCheckoutSuccess();
      setCheckedOut(false);
    }, 1700);
  };

  if (!isOpen) return null;

  return (
    <div className="oru-cart-backdrop" onClick={onClose} role="presentation">
      <aside
        className="oru-cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping cart"
      >
        <div className="cart-header">
          <div>
            <span className="cart-eyebrow">Your Order</span>
            <h2 className="cart-title">Tea Basket</h2>
          </div>
          <button
            type="button"
            className="cart-close-btn"
            onClick={onClose}
            aria-label="Close cart"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {checkedOut ? (
          <div className="cart-success-state">
            <div className="success-circle">
              <i className="fa-solid fa-check" />
            </div>
            <h3>Order Brewed!</h3>
            <p>Your fresh glasses of chai and warm snacks are being poured right now.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty-state">
            <div className="empty-icon">
              <i className="fa-solid fa-mug-hot" />
            </div>
            <h3>Your glass is empty</h3>
            <p>Explore our single-estate brews and warm tea kadai bites to begin your order.</p>
            <a href="#products" className="btn-cream-pill mt-2" onClick={onClose}>
              Browse Teas
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img src={item.image} alt={item.name} className="cart-item-thumb" />

                  <div className="cart-item-info">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                      <h4>{item.name}</h4>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <i className="fa-regular fa-trash-can" />
                      </button>
                    </div>
                    <span className="cart-item-unit">₹{item.price} each</span>

                    <div className="cart-item-bottom">
                      <div className="qty-control">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <i className="fa-solid fa-minus" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <i className="fa-solid fa-plus" />
                        </button>
                      </div>
                      <strong className="cart-item-subtotal">
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-summary-line">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="cart-summary-line">
                <span>Kadai Delivery</span>
                <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
              </div>
              {deliveryFee > 0 && (
                <p className="cart-free-note">
                  Add ₹{250 - subtotal} more for free delivery.
                </p>
              )}
              <div className="cart-summary-total">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>

              <button type="button" className="btn-cream-pill w-100 mt-3" onClick={handleCheckout}>
                Place Order — ₹{total}
              </button>
              <button type="button" className="cart-clear-link" onClick={onClearCart}>
                Clear basket
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default Cart;
