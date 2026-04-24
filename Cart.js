import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';

function Cart({ cart, removeFromCart, setDeliveryAddress }) {
  const navigate = useNavigate();
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  
  // --- NEW: Step Tracker (1 = Cart, 2 = Address Form) ---
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [addressInput, setAddressInput] = useState("");

  const handleConfirmOrder = (e) => {
    e.preventDefault(); // Stop form from refreshing the page
    
    // Save the address to the main App.js state
    setDeliveryAddress(addressInput); 

    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => {
      alert("🎉 Order Confirmed!");
      navigate('/track');
    }, 800);
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        {checkoutStep === 1 ? (
          <Link to="/" className="continue-shopping-btn">← Continue Shopping</Link>
        ) : (
          <button className="continue-shopping-btn" onClick={() => setCheckoutStep(1)} style={{border:'none', cursor:'pointer'}}>← Back to Cart</button>
        )}
        <h1>{checkoutStep === 1 ? `Your basket (${cart.length})` : 'Delivery Details'}</h1>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Cart is empty</h2>
          <Link to="/" className="view-cart-btn" style={{display: 'inline-block', marginTop: '10px'}}>Shop Now</Link>
        </div>
      ) : checkoutStep === 1 ? (
        // --- STEP 1: CART VIEW ---
        <div className="cart-content">
          <div className="cart-items-list">
            {cart.map((item, i) => (
              <div key={i} className="cart-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="item-emoji">{item.name.split(' ')[0]}</span>
                  <span>{item.name.split(' ').slice(1).join(' ')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span className="item-price">₹{item.price}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(i)}>❌</button>
                </div>
              </div>
            ))}
          </div>
          <div className="bill-card">
            <div className="bill-row total"><span>Total</span><span>₹{totalPrice}</span></div>
            {/* Changes step to 2 instead of placing order immediately */}
            <button className="place-order-btn" onClick={() => setCheckoutStep(2)}>Proceed to Checkout ➔</button>
          </div>
        </div>
      ) : (
        // --- STEP 2: ADDRESS FORM VIEW ---
        <div className="checkout-form-container">
          <form className="address-form" onSubmit={handleConfirmOrder}>
            <div className="input-group">
              <label>Full Delivery Address 📍</label>
              <textarea 
                required 
                rows="4" 
                placeholder="Flat No, Building, Street, Area, City..." 
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
              ></textarea>
            </div>
            <div className="input-group">
              <label>Phone Number 📱</label>
              <input type="tel" required placeholder="+91 XXXXX XXXXX" pattern="[0-9]{10,12}" />
            </div>
            
            <div className="bill-card" style={{marginTop: '20px'}}>
              <div className="bill-row total"><span>Amount to Pay</span><span>₹{totalPrice}</span></div>
              <button type="submit" className="place-order-btn" style={{background: '#0984e3'}}>
                Confirm & Pay ➔
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Cart;