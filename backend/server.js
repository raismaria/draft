const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ===== Connect to MongoDB =====
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// ===== Root route =====
app.get("/", (req, res) => {
  res.send("Backend is working");
});

// ===== Dummy products route =====
app.get("/products", (req, res) => {
  const products = [
    {
      _id: "1",
      name: "Product 1",
      price: 10,
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      _id: "2",
      name: "Product 2",
      price: 20,
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      _id: "3",
      name: "Product 3",
      price: 30,
      imageUrl: "https://via.placeholder.com/150",
    },
  ];
  res.json(products);
});

// ===== Start server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
