import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { addToWishlist, removeFromWishlist } from '../redux/wishlistSlice';
import '../styles/product.css';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
 

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [stock, setStock] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const isWishlisted = wishlistItems.some(
    (item) => item._id === product?._id
  );

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        setProduct(data);
        setStock(data.stock);
        const relatedRes = await fetch('/api/products');
        const relatedData = await relatedRes.json();
        setRelatedProducts(relatedData.filter((item) => item._id !== data._id ).slice(0, 4));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleWishlist = () => {
    if (isWishlisted){
    dispatch(removeFromWishlist(product._id));
  } else{
    dispatch(addToWishlist(product));
  }
  };

  const handleAddToCart = () => {
    if (!product || stock === 0) return;

    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1,
      })
    );

    setStock((prev) => prev - 1);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };
  useEffect(() => {
    window.scrollTo({top:0,
      behavior:"smooth",});
    },[id]);
    

  if (loading)
    return (
      <div style={{ textAlign: "center", margin: "100px" }}>
        Loading Product...
      </div>
    );

  if (!product)
    return (
      <div style={{ textAlign: "center", margin: "100px" }}>
        Product Not Found
      </div>
    );

  return (
    <div
      className="product-detail-wrapper"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "30px",
      }}
    >
      <div
        style={{
          marginBottom: "25px",
          fontSize: "15px",
        }}
      >
        <Link to="/">Home</Link> /{" "}
        <Link to="/shop">Shop</Link> /{" "}
        {product.category} /{" "}
        <span>{product.name}</span>
      </div>

      <div className="product-detail">

        <div className="detail-image-container">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="detail-image"
          />
        </div>

        <div className="detail-info">

          <h2 style={{color: '#000'}}>{product.name}</h2>

          <p className="rating">
            ⭐ {product.ratings} | {product.numReviews} Reviews
          </p>

          <div className="price-row">

            <span className="detail-price">
              ₹{product?.price ? product.price.toFixed(2): "0.00"}
            </span>

            <span
              className="wishlist-icon"
              onClick={handleWishlist}
            >
              {isWishlisted ? "❤️" : "🤍"}
            </span>

          </div>
              {/* Description */}
          <div style={{ marginTop: "25px", marginBottom: "30px" }}>
            <h4
              style={{
                color: "#000",
                marginBottom: "12px",
                fontSize: "20px",
              }}
            >
              Product Description
            </h4>

            <p
              style={{
                color: "#666",
                lineHeight: "1.8",
              }}
            >
              {product.description}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            className="shop-btn"
            style={{
              width: "100%",
              fontSize: "18px",
              padding: "15px",
            }}
          >
            {added ? "✓ Added to Cart" : "🛒 Add to Shopping Cart"}
          </button>

          <p
            style={{
              marginTop: "20px",
              color: stock > 0 ? "#10b981" : "#ef4444",
              fontWeight: "600",
              fontSize: "17px",
            }}
          >
            {stock > 0
              ? `● In Stock (${stock} units available)`
              : "● Out of Stock"}
          </p>

        </div>
      </div>
<div style={{ marginTop: "70px" }}>
  <h2 className="related-title">
    ✨ You May Also Like
  </h2>

  <div className="product-grid" >
    {relatedProducts.map((product) => (
      <ProductCard
        key={product._id}
        product={product}
      />
    ))}
  </div>
</div>
      
    </div>
  );
};

export default ProductDetail;