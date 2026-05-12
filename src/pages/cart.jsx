import React, { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./cart.css";

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "BlueWave | Cart";
  }, []);

  const summary = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
      (sum, item) => sum + (item.price || 0) * item.quantity,
      0
    );
    return { totalItems, totalPrice };
  }, [cart]);

  return (
    <section className="cart-page">
      <motion.div
        className="cart-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h1>Your Cart</h1>
        <p>Review your selected services and projects.</p>
      </motion.div>

      <div className="cart-container">
        <motion.div
          className="cart-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
        >
          {cart.length === 0 ? (
            <div className="cart-empty">
              <h2>Your cart is empty</h2>
              <p>Add services or projects to get started.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item-card" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <span className="cart-type">{item.type}</span>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-price">
                    ${item.price ? (item.price * item.quantity).toFixed(2) : "0.00"}
                  </div>
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </motion.div>

        <motion.aside
          className="cart-summary"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        >
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Total Items</span>
            <strong>{summary.totalItems}</strong>
          </div>
          <div className="summary-row">
            <span>Estimated Total</span>
            <strong>${summary.totalPrice.toFixed(2)}</strong>
          </div>
          <button
            className="checkout-button"
            disabled={cart.length === 0}
            onClick={() => navigate("/signup")}
          >
            Proceed to Checkout
          </button>
          {cart.length > 0 && (
            <button className="clear-button" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </motion.aside>
      </div>
    </section>
  );
}
