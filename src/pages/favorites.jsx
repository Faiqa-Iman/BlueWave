import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import "./favorites.css";

export default function Favorites() {
  const { cart, favorites, addToCart, removeFromCart, removeFromFavorites } = useApp();

  useEffect(() => {
    document.title = "BlueWave | Favorites";
  }, []);

  return (
    <section className="favorites-page">
      <motion.div
        className="favorites-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h1>Favorites</h1>
        <p>Quick access to the items you love.</p>
      </motion.div>

      <div className="favorites-container">
        {favorites.length === 0 ? (
          <motion.div
            className="favorites-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
          >
            <h2>No favorites yet</h2>
            <p>Browse services or projects and add them to favorites.</p>
          </motion.div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((item) => {
              const cartId = item.id.replace("favorite-", "");
              const isInCart = cart.some((entry) => entry.id === cartId);
              return (
                <motion.div
                  key={item.id}
                  className="favorite-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div>
                    <h3>{item.name}</h3>
                    <span className="favorite-type">{item.type}</span>
                    <p>{item.description}</p>
                  </div>
                  <div className="favorite-actions">
                    <button
                      className="favorite-cart"
                      onClick={() =>
                        isInCart
                          ? removeFromCart(cartId)
                          : addToCart({
                              id: cartId,
                              name: item.name,
                              type: item.type,
                              price: item.price || 0,
                            })
                      }
                    >
                      {isInCart ? "Added to Cart" : "Add to Cart"}
                    </button>
                    <button
                      className="favorite-remove"
                      onClick={() => removeFromFavorites(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
