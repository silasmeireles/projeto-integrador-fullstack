const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const databaseDir = path.join(__dirname, '../../database');
if (!fs.existsSync(databaseDir)) fs.mkdirSync(databaseDir, { recursive: true });

const db = new Database(path.join(databaseDir, 'estoque.db'));
db.pragma('foreign_keys = ON');
const schema = fs.readFileSync(path.join(databaseDir, 'schema.sql'), 'utf8');
db.exec(schema);

module.exports = db;
