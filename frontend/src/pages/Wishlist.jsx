import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {removeFromWishlist } from '../redux/wishlistSlice';

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  if (wishlistItems.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '80px 20px'
        }}
      >
        <h2>Your Wishlist is Empty ❤️</h2>
        <p>Add your favorite beauty products here.</p>

        <Link to="/shop" className="shop-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: '1200px',
        margin: '40px auto',
        padding: '20px'
      }}
    >
      <h2 style={{ marginBottom: '30px', color: "#ff5c8a" }}>
        My Wishlist ❤️
      </h2>

      <div className="product-grid">
        {wishlistItems.map((product) => (
          <div
            className="product-card"
            key={product._id}
          >
            <div className="product-image-container">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
              />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <div className="price-row">
                <span className="price">
                  ₹{product.price}
                </span>

                <span
                  className="wishlist-icon"
                  onClick={() =>
                    dispatch(removeFromWishlist(product._id))
                  }
                >
                  ❤️
                </span>
              </div>

              <Link
                to={`/product/${product._id}`}
                className="shop-btn"
              >
                View Product
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;