const fs = require('fs');
const path = require('path');
const db = require('./database');

const seedPath = path.join(__dirname, 'seed.sql');
const seed = fs.readFileSync(seedPath, 'utf8');

db.exec('BEGIN');

try {
  db.exec(seed);
  db.exec('COMMIT');

  const { count } = db.prepare('SELECT COUNT(*) AS count FROM products').get();
  console.log(`Base inicializada: ${count} productos disponibles.`);
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}
