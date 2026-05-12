import React, { useState } from 'react';
import './FloatingCart.css';

export const FloatingCart = ({ items, onRemoveItem }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="floating-cart">
      <button 
        className="floating-cart-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="cart-icon">🛒</span>
        <span className="cart-count">{items.length}</span>
      </button>

      {isOpen && (
        <div className="floating-cart-panel">
          <div className="cart-header">
            <h3>Services Cart</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="cart-items">
            {items.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <ul>
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <span>{item.name} × {item.quantity}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="cart-footer">
            <p className="item-count">Total Items: {items.length}</p>
            {items.length > 0 && (
              <button className="checkout-btn">Proceed to Checkout</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingCart;
