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

const router = express.Router();

router.get('/health', getHealth);
router.get('/products', getProducts);
router.get('/products/:id', getProduct);
router.post('/products', postProduct);
router.post('/products/new', postProduct); 
router.put('/products/:id', patchProduct);
router.patch('/products/:id', patchProduct);
router.delete('/products/:id', removeProduct);
router.get('/orders', getOrders);
router.get('/dashboard/stats', getStats);

router.use((req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado.' });
});

module.exports = router;
