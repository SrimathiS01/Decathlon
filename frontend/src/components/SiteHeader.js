import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../styles/Layout.css';

const SiteHeader = () => {
  const cartCount = useSelector((state) => state.cart.items.length);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" onClick={() => navigate('/home')}>SPORTS WORLD</div>
        <nav className="main-nav">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products/sports-dress">Sports Dress</Link>
          <Link to="/products/shoes">Shoes</Link>
          <Link to="/products/water-bottle">Water Bottles</Link>
          <Link to="/products/ball">Balls</Link>
          <Link to="/products/bat">Bats</Link>
          <Link to="/products/bag">Bags</Link>
        </nav>
        <div className="header-actions">
          <form onSubmit={(e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(query)}`); }}>
            <input
              className="search-input"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <Link to="/cart" className="cart-link">Cart ({cartCount})</Link>
          <Link to="/orders" className="auth-link">Orders</Link>
          <Link to="/login" className="auth-link">Login</Link>
          <Link to="/" className="auth-link">Register</Link>
        
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;


