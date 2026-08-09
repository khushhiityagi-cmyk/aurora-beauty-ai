import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">

      <div className="navbar-brand">
 
  <Link to="/" className="brand-link">
    <span className="brand-name">🌸 Aurora Beauty</span>
  </Link>
</div>
   
    
 

      <ul className="navbar-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/shop">Shop</Link>
        </li>
        

              {/* <li>
                  <Link to="/wishlist" className="wishlist-link">
                    ♡ Wishlist
                    </Link>
              </li> */}
              <li>
  <Link to="/wishlist" className="wishlist-link">
    ❤️ Wishlist
    {/* <span className="cart-count">{wishlistItems.length}</span> */}
  </Link>
</li>

        <li>
           <Link to="/cart">
              🛒 Cart
           
         </Link>
          </li>

        {user ? (
          <>
            <li>
              <Link to="/profile">
                Hi, {user.name}
              </Link>
            </li>

            {user.role === "admin" && (
              <li>
                <Link to="/admin">
                  Admin
                </Link>
              </li>
            )}

            <li>
              <button
                onClick={handleLogout}
                className="btn-logout"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login">
              Login
            </Link>
          </li>
        )}

      </ul>

    </nav>
  );
};

export default Navbar;