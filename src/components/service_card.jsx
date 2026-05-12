import React from 'react';
import './service_card.css';

export const ServiceCard = (props) => {
    return (
        <div className='service-card-item'>
            <div className="service-icon-large">{props.icon}</div>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
            <div className="service-card-actions">
              {props.onAddToCart && (
                <button 
                  className="btn-add-to-cart" 
                  onClick={() => props.onAddToCart(props.title)}
                >
                  {props.isInCart ? "Added to Cart" : "Add to Cart"}
                </button>
              )}
              {props.onAddToFavorites && (
                <button
                  className={`btn-add-to-favorite ${props.isFavorite ? "active" : ""}`}
                  onClick={() => props.onAddToFavorites(props.title)}
                >
                  {props.isFavorite ? "Added to Favorites" : "Add to Favorites"}
                </button>
              )}
            </div>
        </div>
    )
}

export default ServiceCard;
