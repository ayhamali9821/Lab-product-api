const express = require("express");
const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 }
];

// GET all products
router.get("/", (req, res) => {
  res.json(products);
});

// GET product by id
router.get("/:id", (req, res) => {
  const product = products.find(product => product.id == req.params.id);
  res.json(product);
});

// POST add product
router.post("/", (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price
  };

  products.push(newProduct);
  res.json(newProduct);
});

// PUT update product
router.put("/:id", (req, res) => {
  const product = products.find(product => product.id == req.params.id);

  product.name = req.body.name;
  product.price = req.body.price;

  res.json(product);
});

// DELETE product
router.delete("/:id", (req, res) => {
  products = products.filter(product => product.id != req.params.id);
  res.json({ message: "Product deleted" });
});

module.exports = router;