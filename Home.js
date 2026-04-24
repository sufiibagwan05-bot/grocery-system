import React, { useState } from 'react';

const dummyData = [
  // --- FRUITS & VEG ---
  { id: 1, name: "🍎 Kashmiri Apples", price: 120, category: "Fruits", rating: 4.8 },
  { id: 2, name: "🍌 Robusta Bananas", price: 40, category: "Fruits", rating: 4.6 },
  { id: 3, name: "🍇 Green Grapes", price: 90, category: "Fruits", rating: 4.7 },
  { id: 4, name: "🍉 Fresh Watermelon", price: 80, category: "Fruits", rating: 4.5 },
  { id: 5, name: "🥦 Fresh Broccoli", price: 50, category: "Fruits", rating: 4.5 },
  
  // --- DAIRY ---
  { id: 6, name: "🥛 Amul Taaza Milk", price: 65, category: "Dairy", rating: 4.9 },
  { id: 7, name: "🥚 Farm Fresh Eggs", price: 80, category: "Dairy", rating: 4.7 },
  { id: 8, name: "🧀 Amul Cheese Slices", price: 130, category: "Dairy", rating: 4.8 },
  { id: 9, name: "🧈 Salted Butter", price: 55, category: "Dairy", rating: 4.9 },
  { id: 10, name: "🥣 Malai Paneer", price: 90, category: "Dairy", rating: 4.6 },

  // --- SNACKS & BAKERY ---
  { id: 11, name: "🍞 Whole Wheat Bread", price: 40, category: "Snacks", rating: 4.2 },
  { id: 12, name: "🍫 Cadbury Dairy Milk", price: 100, category: "Snacks", rating: 4.9 },
  { id: 13, name: "🍪 Good Day Cookies", price: 30, category: "Snacks", rating: 4.4 },
  { id: 14, name: "🥔 Lay's Magic Masala", price: 20, category: "Snacks", rating: 4.8 },
  { id: 15, name: "🍿 Act II Popcorn", price: 35, category: "Snacks", rating: 4.3 },

  // --- DAILY FOODS / GRAINS ---
  { id: 16, name: "🍚 Premium Basmati Rice", price: 150, category: "Grains", rating: 4.9 },
  { id: 17, name: "🌾 Aashirvaad Atta", price: 220, category: "Grains", rating: 4.8 },
  { id: 18, name: "🥣 Yellow Toor Dal", price: 140, category: "Grains", rating: 4.7 },
  { id: 19, name: "🌻 Fortune Sunflower Oil", price: 160, category: "Grains", rating: 4.6 },
  { id: 20, name: "🍚 Thick Poha", price: 60, category: "Grains", rating: 4.5 },
];

const categories = ["All", "Fruits", "Dairy", "Snacks", "Grains"];

function Home({ addToCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCat, setActiveCat] = useState("All");

  const filteredItems = dummyData.filter(item => 
    (activeCat === "All" || item.category === activeCat) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container">
      {/* Category Ribbon */}
      <div className="category-ribbon">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`cat-pill ${activeCat === cat ? 'active' : ''}`} 
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Simple Search Bar */}
      <div className="search-header">
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Search groceries..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>
      </div>

      <div className="product-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="product-card">
            <div className="product-icon">{item.name.split(' ')[0]}</div>
            <div className="product-info">
              <span className="category-tag">{item.category}</span>
              <h3 className="product-title">{item.name.split(' ').slice(1).join(' ')}</h3>
              <div className="price-row">
                <span className="price-tag">₹{item.price}</span>
                <button className="add-btn" onClick={() => addToCart(item)}>+ ADD</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;