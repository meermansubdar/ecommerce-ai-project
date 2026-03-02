const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// Get All Products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add Product
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// Recommendation (Popularity Based)
router.get("/recommendations", async (req, res) => {
  const products = await Product.find()
    .sort({ purchases: -1 })
    .limit(5);
  res.json(products);
});

module.exports = router;