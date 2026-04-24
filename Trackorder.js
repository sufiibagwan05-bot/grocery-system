import React from 'react';

// Receive the address as a prop
function TrackOrder({ deliveryAddress }) {
  const stages = [
    { name: "Order Confirmed", status: "completed", time: "Just Now" },
    { name: "Packing Groceries", status: "current", time: "In Progress" },
    { name: "Out for Delivery", status: "pending", time: "--" },
    { name: "Delivered", status: "pending", time: "--" }
  ];

  return (
    <div className="track-container">
      <h2>Track Your Delivery 🚚</h2>
      
      {/* --- NEW: Show the user's address --- */}
      <div className="delivery-address-card">
        <h4>📍 Delivering to:</h4>
        <p>{deliveryAddress || "Home Location (Not Provided)"}</p>
      </div>

      <div className="tracking-map-box">
        <div className="map-placeholder">Estimated Arrival: 12 Minutes</div>
      </div>
      
      <div className="status-list">
        {stages.map((stage, idx) => (
          <div key={idx} className={`status-item ${stage.status}`}>
            <div className="status-dot"></div>
            <div className="status-info">
              <h4>{stage.name}</h4>
              <p>{stage.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrackOrder;