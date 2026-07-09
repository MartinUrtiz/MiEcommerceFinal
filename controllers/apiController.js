const {
  fetchProducts,
  fetchProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchOrders,
  fetchDashboardStats,
} = require('../service/dashboardService');

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function normalizeProduct(input, current = {}) {
  const product = { ...current, ...input };
  const name = typeof product.name === 'string' ? product.name.trim() : '';
  const price = Number(product.price);
  const stock = Number(product.stock ?? 0);

  const images = (Array.isArray(product.images) ? product.images : [])
    .map((img) => (typeof img === 'string' ? img : img?.url))
    .filter((url) => typeof url === 'string' && url.trim())
    .map((url) => url.trim());

  if (!name) return { error: 'El nombre es obligatorio.' };
  if (!Number.isFinite(price) || price < 0) {
    return { error: 'El precio debe ser un numero mayor o igual a cero.' };
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return { error: 'El stock debe ser un numero entero mayor o igual a cero.' };
  }

  return {
    value: {
      name,
      price,
      category: product.category || null,
      description: product.description || null,
      image: product.image || null,
      featured: product.featured === true || Number(product.featured) === 1 ? 1 : 0,
      stock,
      images,
    },
  };
}

function getHealth(req, res) {
  res.json({ status: 'ok' });
}

function getProducts(req, res) {
  const products = fetchProducts(req.query);
  res.json({ data: products, total: products.length });
}

function getProduct(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de producto invalido.' });

  const product = fetchProduct(id);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado.' });

  res.json({ data: product });
}

function postProduct(req, res) {
  const { value, error } = normalizeProduct(req.body);
  if (error) return res.status(400).json({ error });

  res.status(201).json({ data: createProduct(value) });
}

function patchProduct(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de producto invalido.' });

  const current = fetchProduct(id);
  if (!current) return res.status(404).json({ error: 'Producto no encontrado.' });

  const { value, error } = normalizeProduct(req.body, current);
  if (error) return res.status(400).json({ error });

  res.json({ data: updateProduct(id, value) });
}

function removeProduct(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de producto invalido.' });
  if (!deleteProduct(id)) {
    return res.status(404).json({ error: 'Producto no encontrado.' });
  }

  res.status(204).send();
}

function getOrders(req, res) {
  const orders = fetchOrders();
  res.json({ data: orders, total: orders.length });
}

function getStats(req, res) {
  res.json({ data: fetchDashboardStats() });
}

module.exports = {
  getHealth,
  getProducts,
  getProduct,
  postProduct,
  patchProduct,
  removeProduct,
  getOrders,
  getStats,
};
