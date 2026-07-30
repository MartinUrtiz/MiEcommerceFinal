const {
  fetchCategories,
  fetchCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../service/categoriesService');

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function normalizeCategory(input) {
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  if (!name) return { error: 'El nombre es obligatorio.' };
  return { value: { name } };
}

// Traduce el error de constraint UNIQUE de SQLite a una respuesta 409 legible
function isUniqueConstraintError(err) {
  return typeof err?.message === 'string' && err.message.includes('UNIQUE constraint failed');
}

function getCategories(req, res) {
  const categories = fetchCategories();
  res.json({ data: categories, total: categories.length });
}

function getCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de categoria invalido.' });

  const category = fetchCategory(id);
  if (!category) return res.status(404).json({ error: 'Categoria no encontrada' });

  res.json({ data: category });
}

function postCategory(req, res) {
  const { value, error } = normalizeCategory(req.body);
  if (error) return res.status(400).json({ error });

  try {
    res.status(201).json({ data: createCategory(value) });
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      return res.status(409).json({ error: 'Ya existe una categoria con ese nombre.' });
    }
    throw err;
  }
}

function putCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de categoria invalido.' });

  const current = fetchCategory(id);
  if (!current) return res.status(404).json({ error: 'Categoria no encontrada' });

  const { value, error } = normalizeCategory(req.body);
  if (error) return res.status(400).json({ error });

  try {
    res.json({ data: updateCategory(id, value) });
  } catch (err) {
    if (isUniqueConstraintError(err)) {
      return res.status(409).json({ error: 'Ya existe una categoria con ese nombre.' });
    }
    throw err;
  }
}

function removeCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'ID de categoria invalido.' });

  if (!deleteCategory(id)) {
    return res.status(404).json({ error: 'Categoria no encontrada' });
  }

  res.status(204).send();
}

module.exports = {
  getCategories,
  getCategory,
  postCategory,
  putCategory,
  removeCategory,
};