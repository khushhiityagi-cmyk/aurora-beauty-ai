import React from "react";
import { Link } from "react-router-dom";
import "./SaleBanner.css";
 

const SaleBanner = () => {
  return (
    <section className="sale-banner">
      <img src="/images/spring-sale-banner.jpg" alt="Spring Beauty Sale" />

      <div className="banner-overlay">
        <p className="banner-subtitle">Limited Time</p>

        <h1 className="banner-title">
          Spring Beauty
          <br />
          Sale
        </h1>

        <p className="banner-discount">
          Up to <span>40% Off</span>
        </p>

        <Link to="/shop" className="shop-btn">
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default SaleBanner;