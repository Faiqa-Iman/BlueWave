import { handleImageError } from '../utils/imageHandler';
import './Projects_proj.css';

export const Projects_proj = (props) => {
        return (
                <div className='project-card'>
                        <img src={props.imgSrc} onError={handleImageError} alt={props.name} />
                        <h3>{props.name}</h3>
                        <p>{props.description}</p>
                        {(props.onAddToCart || props.onAddToFavorites) && (
                            <div className="project-card-actions">
                                {props.onAddToCart && (
                                    <button
                                        className="btn-project-cart"
                                        onClick={() => props.onAddToCart(props.name)}
                                    >
                                        {props.isInCart ? "Added to Cart" : "Add to Cart"}
                                    </button>
                                )}
                                {props.onAddToFavorites && (
                                    <button
                                        className={`btn-project-favorite ${props.isFavorite ? "active" : ""}`}
                                        onClick={() => props.onAddToFavorites(props.name)}
                                    >
                                        {props.isFavorite ? "Added to Favorites" : "Add to Favorites"}
                                    </button>
                                )}
                            </div>
                        )}
                </div>
        )
}

export default Projects_proj;