// frontend/src/pages/Checkout.js
import React, { useState } from 'react';

function Checkout({ cart }) {
  // State to hold the user's typed details
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  // This handles typing in the boxes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // This runs when they click the final "Place Order" button
  const handlePlaceOrder = (e) => {
    e.preventDefault(); // Stops the page from refreshing
    alert(`🎉 Order Confirmed for ${formData.name}!\nDelivering to: ${formData.address}\nTotal Paid: ₹${calculateTotal()}`);
  };

  return (
    <div className="dashboard-container">
      <h1 className="header">📍 Delivery Details</h1>
      
      <div className="table-card" style={{ padding: '30px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Left Side: The Form */}
        <form onSubmit={handlePlaceOrder} style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h3>Enter your details:</h3>
          <input 
            type="text" name="name" placeholder="Full Name" required
            onChange={handleChange} style={inputStyle} 
          />
          <input 
            type="tel" name="phone" placeholder="Phone Number" required
            onChange={handleChange} style={inputStyle} 
          />
          <textarea 
            name="address" placeholder="Complete Delivery Address" required rows="4"
            onChange={handleChange} style={{...inputStyle, resize: 'none'}} 
          ></textarea>
          
          <button type="submit" className="add-btn" style={{ padding: '15px', fontSize: '1.2rem', marginTop: '10px' }}>
            Place Order (₹{calculateTotal()})
          </button>
        </form>

        {/* Right Side: Order Summary */}
        <div style={{ flex: '1', minWidth: '250px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <h3>Order Summary</h3>
          <p>Total Items: {cart.length}</p>
          <hr />
          <h2 style={{ color: '#2c3e50' }}>To Pay: ₹{calculateTotal()}</h2>
          <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Cash on Delivery available.</p>
        </div>

      </div>
    </div>
  );
}

// A quick style object to make the inputs look nice!
const inputStyle = {
  padding: '12px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  fontSize: '1rem',
  fontFamily: 'inherit'
};

export default Checkout;