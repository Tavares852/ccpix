const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/ccpix.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar com o banco de dados:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite.');
  }
});

// Criar tabelas se não existirem
db.serialize(() => {
  // Tabela de usuários
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    balance REAL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tabela de cartões
  db.run(`CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    brand TEXT NOT NULL,
    number TEXT NOT NULL,
    cvv TEXT NOT NULL,
    expiry TEXT NOT NULL,
    balance REAL NOT NULL,
    status TEXT DEFAULT 'available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tabela de compras
  db.run(`CREATE TABLE IF NOT EXISTS purchases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    card_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (card_id) REFERENCES cards (id)
  )`);

  // Tabela de consultas
  db.run(`CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    query TEXT NOT NULL,
    result TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Tabela de afiliados
  db.run(`CREATE TABLE IF NOT EXISTS affiliates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    referral_code TEXT UNIQUE NOT NULL,
    commission_rate REAL DEFAULT 0.10,
    total_earnings REAL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Tabela de pagamentos
  db.run(`CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    pix_key TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Tabela de depoimentos
  db.run(`CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    initials TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    client_since TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Inserir dados de exemplo
  db.run(`INSERT OR IGNORE INTO testimonials (name, initials, content, rating, client_since) VALUES 
    ('Marcos L.', 'ML', 'Nunca vi um sistema tão completo e fácil de usar. As consultas são rápidas e precisas, e o suporte é extremamente eficiente. Recomendo a todos os profissionais da área.', 5, '2023'),
    ('Rafael A.', 'RA', 'Comecei como cliente e agora sou afiliado. A plataforma é sensacional, sempre com novidades e atualizações. O método elite então é simplesmente fantástico, resultados garantidos.', 5, '2024'),
    ('João V.', 'JV', 'Os cartões premium são de excelente qualidade e o sistema de consultas é o mais completo que já utilizei. Estou muito satisfeito com os serviços e recomendo a todos.', 5, '2024')`);

  // Inserir cartões de exemplo
  db.run(`INSERT OR IGNORE INTO cards (type, brand, number, cvv, expiry, balance) VALUES 
    ('full', 'Visa', '4532123456789012', '123', '12/26', 1500.00),
    ('consultável', 'Mastercard', '5555123456789012', '456', '11/25', 2300.50),
    ('básico', 'Visa', '4111123456789012', '789', '10/27', 850.75),
    ('full', 'American Express', '3782123456789012', '1234', '09/26', 3200.00),
    ('consultável', 'Visa', '4000123456789012', '567', '08/25', 1750.25)`);
});

module.exports = db;

