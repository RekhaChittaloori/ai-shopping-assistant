const express = require('express');
const router = express.Router();
const products = require('../data/products');

// GET /api/products
router.get('/', (req, res) => {
  let result = [...products];
  const { category, search, minPrice, maxPrice, sort, inStock } = req.query;
  if (category) result = result.filter(p => p.category.toLowerCase() === category.toLowerCase() || p.subcategory.toLowerCase().includes(category.toLowerCase()));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.tags.some(t => t.includes(q)) || p.subcategory.toLowerCase().includes(q));
  }
  if (minPrice) result = result.filter(p => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter(p => p.price <= Number(maxPrice));
  if (inStock === 'true') result = result.filter(p => p.inStock);
  if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
  else if (sort === 'discount') result.sort((a, b) => b.discount - a.discount);
  res.json({ products: result, total: result.length });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
