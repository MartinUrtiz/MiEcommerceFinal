const express = require('express');
const {
  getHealth,
  getProducts,
  getProduct,
  postProduct,
  patchProduct,
  removeProduct,
  getOrders,
  getStats,
} = require('../controllers/apiController');
const {
  getCategories,
  getCategory,
  postCategory,
  putCategory,
  removeCategory,
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/health', getHealth);
router.get('/products', getProducts);
router.get('/products/:id', getProduct);
router.post('/products', postProduct);
router.post('/products/new', postProduct);
router.put('/products/:id', patchProduct);
router.patch('/products/:id', patchProduct);
router.delete('/products/:id', removeProduct);

router.get('/categories', getCategories);
router.get('/categories/:id', getCategory);
router.post('/categories', postCategory);
router.put('/categories/:id', putCategory);
router.delete('/categories/:id', removeCategory);

router.get('/orders', getOrders);
router.get('/dashboard/stats', getStats);

router.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado.' });
});

module.exports = router;