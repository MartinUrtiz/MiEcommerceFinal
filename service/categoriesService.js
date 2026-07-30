const db = require('../db/database');

function fetchCategories() {
  return db.prepare('SELECT * FROM categories ORDER BY name COLLATE NOCASE ASC').all();
}

function fetchCategory(id) {
  return db.prepare('SELECT * FROM categories WHERE id = ?').get(id) || null;
}

function createCategory({ name }) {
  const result = db.prepare('INSERT INTO categories (name) VALUES (?)').run(name);
  return fetchCategory(result.lastInsertRowid);
}

function updateCategory(id, { name }) {
  const result = db
    .prepare('UPDATE categories SET name = ? WHERE id = ?')
    .run(name, id);

  if (!result.changes) return null;
  return fetchCategory(id);
}

function deleteCategory(id) {
  return db.prepare('DELETE FROM categories WHERE id = ?').run(id).changes > 0;
}

module.exports = {
  fetchCategories,
  fetchCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};