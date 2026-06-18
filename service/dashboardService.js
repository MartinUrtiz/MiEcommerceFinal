const db = require('../db/database');

const productOrderBy = {
  name: 'name COLLATE NOCASE ASC',
  price_asc: 'price ASC',
  price_desc: 'price DESC',
  newest: 'id DESC',
};

function fetchProducts({ search = '', category = '', sort = 'newest' } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push('LOWER(name) LIKE LOWER(?)');
    params.push(`%${search}%`);
  }

  if (category) {
    conditions.push('LOWER(category) = LOWER(?)');
    params.push(category);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = productOrderBy[sort] || productOrderBy.newest;

  return db.prepare(
    `SELECT * FROM products ${where} ORDER BY ${orderBy}`
  ).all(...params);
}

function fetchProduct(id) {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id) || null;
}

function createProduct(product) {
  const result = db.prepare(`
    INSERT INTO products (name, price, category, description, image, featured)
    VALUES (@name, @price, @category, @description, @image, @featured)
  `).run(product);

  return fetchProduct(result.lastInsertRowid);
}

function updateProduct(id, product) {
  const result = db.prepare(`
    UPDATE products
    SET name = @name,
        price = @price,
        category = @category,
        description = @description,
        image = @image,
        featured = @featured
    WHERE id = @id
  `).run({ id, ...product });

  return result.changes ? fetchProduct(id) : null;
}

function deleteProduct(id) {
  return db.prepare('DELETE FROM products WHERE id = ?').run(id).changes > 0;
}

function fetchOrders() {
  return db.prepare(`
    SELECT
      orders.id,
      orders.user_id,
      users.name AS user_name,
      users.email AS user_email,
      orders.created_at,
      COALESCE(SUM(order_items.quantity), 0) AS total_units,
      COALESCE(SUM(order_items.quantity * order_items.price), 0) AS total
    FROM orders
    LEFT JOIN users ON users.id = orders.user_id
    LEFT JOIN order_items ON order_items.order_id = orders.id
    GROUP BY orders.id
    ORDER BY orders.created_at DESC
  `).all();
}

function fetchDashboardStats() {
  const summary = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM products) AS products,
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM orders) AS orders,
      COALESCE((
        SELECT SUM(quantity * price)
        FROM order_items
      ), 0) AS revenue
  `).get();

  const salesByCategory = db.prepare(`
    SELECT
      COALESCE(products.category, 'Sin categoria') AS category,
      SUM(order_items.quantity) AS units,
      SUM(order_items.quantity * order_items.price) AS revenue
    FROM order_items
    JOIN products ON products.id = order_items.product_id
    GROUP BY products.category
    ORDER BY revenue DESC
  `).all();

  return {
    summary,
    salesByCategory,
    recentOrders: fetchOrders().slice(0, 5),
  };
}

module.exports = {
  fetchProducts,
  fetchProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchOrders,
  fetchDashboardStats,
};
