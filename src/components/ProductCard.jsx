import './ProductCard.css';

function ProductCard({ product, isLiked, onToggleLike, onAddToCart, onBuyNow }) {
  return (
    <article className="oru-product-card">
      {/* Image Header */}
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        <div className="product-media-overlay" />

        {product.badge && <span className="product-badge">{product.badge}</span>}

        <button
          type="button"
          className={`product-like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => onToggleLike(product.id)}
          aria-label={isLiked ? `Remove ${product.name} from favorites` : `Like ${product.name}`}
          title={isLiked ? 'Remove from favorites' : 'Save to favorites'}
        >
          <i className={isLiked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'} />
        </button>

        <span className="product-origin-pill">
          <i className="fa-solid fa-mountain" /> {product.origin}
        </span>
      </div>

      {/* Content Body */}
      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-category">{product.category}</span>
          <span className="product-rating">
            <i className="fa-solid fa-star" /> {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-price-row">
          <div>
            <span className="product-price">₹{product.price}</span>
            <span className="product-volume"> / {product.volume}</span>
          </div>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn-product-add"
            onClick={() => onAddToCart(product)}
          >
            <i className="fa-solid fa-cart-plus" /> Add to Cart
          </button>
          <button
            type="button"
            className="btn-product-buy"
            onClick={() => onBuyNow(product)}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
