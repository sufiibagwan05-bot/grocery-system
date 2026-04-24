import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import TrackOrder from './pages/Trackorder'; // Ensure capital 'O' if you fixed it earlier!
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  
  // --- NEW: State to store the delivery address ---
  const [deliveryAddress, setDeliveryAddress] = useState("");

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : '';
  }, [isDarkMode]);

  const addToCart = (product) => setCart([...cart, product]);
  
  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((item, index) => index !== indexToRemove));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Router>
      <div className="app-wrapper">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="logo">🌿 QUICK-GROCERY</Link>
            <div className="nav-actions">
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="theme-toggle">
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              {user ? (
                <div className="user-profile-nav">
                  <span className="user-avatar">👤</span>
                  <span className="user-name">Hi, {user.name}</span>
                  <button onClick={() => setUser(null)} className="logout-mini">Logout</button>
                </div>
              ) : (
                <Link to="/login" className="nav-item">Login</Link>
              )}
              <Link to="/cart" className="nav-cart">
                🛒 <span className="cart-count">{cart.length}</span>
              </Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            {/* --- NEW: Pass setDeliveryAddress to Cart --- */}
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} setDeliveryAddress={setDeliveryAddress} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            {/* --- NEW: Pass deliveryAddress to TrackOrder --- */}
            <Route path="/track" element={<TrackOrder deliveryAddress={deliveryAddress} />} />
          </Routes>
        </main>

        {cart.length > 0 && (
          <div className="checkout-bar-container">
            <div className="checkout-bar">
              <div className="checkout-info">
                <span className="item-count">{cart.length} Items Added</span>
                <span className="total-amt">₹{totalPrice}</span>
              </div>
              <Link to="/cart" className="view-cart-btn">View Cart ➔</Link>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;