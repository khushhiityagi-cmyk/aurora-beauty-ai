import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const isWishlisted = wishlistItems.some(
    (item) => item._id === product._id
  );

  const handleWishlist = () => {
    if (isWishlisted){
    dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist(product));
    } };

  return (
    <div className="product-card">

      <div className="product-image-container">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">

        <p className="rating">
          ⭐ {product.ratings } | {product.numReviews} Reviews
        </p>
       

        <h3>{product.name}</h3>

        <div className="price-row">
          <span className="price">₹{product.price}</span>

          <span
            className="wishlist-icon"
            onClick={handleWishlist}
          >
            {isWishlisted ? '❤️' : '🤍'}
          </span>
        </div>

        <Link
          to={`/product/${product._id}`}
          className="shop-btn"
          state={{ product }}
        >
          Shop Now
        </Link>

      </div>

    </div>
  );
};

export default ProductCard;