import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import SaleBanner from '../components/SaleBanner';
import '../styles/product.css';


const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data.slice(0, 4)); // Glow Collection 
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  
  

  return (
   <div className="home-container">
  
    <div className="hero-banner">
  <video
    className="hero-video"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/videos/hero.mp4" type="video/mp4" />
  </video>

  <div className="hero-overlay">
    <h1>Welcome to Aurora Beauty</h1>
    <p>Enhance your natural beauty with premium skincare products.</p>
  </div>

  
    {/* <h1 style={{ fontSize: "50px", fontWeight: "750", fontFamily: "'Montserrat', sans-serif" }}>Welcome to Aurora Beauty</h1>
    <p style={{ color: "#1A1A1A", fontFamily: "'Montserrat', sans-serif", fontSize: "20px" }}>Enhance your natural beauty with premium skincare products.</p>
  */}
  </div>
  <SaleBanner />
   
  <h2 className="glow-collection">Glow Collection</h2>
 

  {loading ? (
    <div>Loading...</div>
  ) : (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )}
  
  
  
</div>
  );
};

export default Home;
