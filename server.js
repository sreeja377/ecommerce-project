const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// ✅ CONNECT MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ ROUTES
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/orders", orderRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

// ✅ STATIC FILES (frontend)
app.use(express.static("public"));

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));