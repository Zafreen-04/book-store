import { Link } from "react-router-dom";

function ProductCard({
  product,
  addToCart,
  addToWishlist,
}) {
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
        />
      </Link>

      <div className="card-content">
        <h2>{product.name}</h2>

        <p>₹{product.price}</p>

        <div className="rating">
          ⭐ {product.rating}
        </div>

        {product.stock > 5 && (
          <div className="in-stock">
            ✅ In Stock
          </div>
        )}

        {product.stock > 0 &&
          product.stock <= 5 && (
            <div className="low-stock">
              ⚠️ Only {product.stock} left
            </div>
          )}

        {product.stock === 0 && (
          <div className="out-stock">
            ❌ Out of Stock
          </div>
        )}

        <div className="card-buttons">
          <button
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
          >
            {product.stock === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </button>

          <button
            onClick={() => addToWishlist(product)}
          >
            ❤️ Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;