const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'store.db'); 
const schemaPath = path.join(__dirname, 'schema.sql');

const db = new Database(dbPath); 

const schema = fs.readFileSync(schemaPath, 'utf-8');
db.exec(schema);

// Migracion: si la base ya existia de antes (sin la columna "stock"),
// CREATE TABLE IF NOT EXISTS no la agrega sola, hay que sumarla a mano.
const productColumns = db.prepare('PRAGMA table_info(products)').all();
const hasStock = productColumns.some((column) => column.name === 'stock');
if (!hasStock) {
  db.exec('ALTER TABLE products ADD COLUMN stock INTEGER NOT NULL DEFAULT 0');
}

module.exports = db;