const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config(); 

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas (This uses your secret .env file!)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🟢 SUCCESS! Connected to MongoDB Cloud Database!"))
  .catch((err) => console.log("🔴 MongoDB Connection Error: ", err));

// 2. Create the Blueprint (Schema) for a Grocery Item
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number
});

// 3. Create the Database Model
const Product = mongoose.model('Product', productSchema);

// 4. Fetch data from the REAL database when the frontend asks
app.get('/api/groceries', async (req, res) => {
  try {
    const items = await Product.find(); 
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`⚡ Server is running on port ${PORT}`);
});