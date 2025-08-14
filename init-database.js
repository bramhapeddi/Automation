const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const path = require('path');

// Database path
const dbPath = path.join(__dirname, 'test-database.db');

// Create/connect to database
const db = new sqlite3.Database(dbPath);

console.log('Initializing test database...');
console.log(`Database path: ${dbPath}`);

// Initialize database tables
db.serialize(() => {
  console.log('Creating tables...');
  
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    firstName TEXT,
    lastName TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating users table:', err.message);
    } else {
      console.log('Users table created successfully');
    }
  });

  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating products table:', err.message);
    } else {
      console.log('Products table created successfully');
    }
  });

  // Orders table
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    productId INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    totalPrice REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users (id),
    FOREIGN KEY (productId) REFERENCES products (id)
  )`, (err) => {
    if (err) {
      console.error('Error creating orders table:', err.message);
    } else {
      console.log('Orders table created successfully');
    }
  });

  // Insert sample data
  console.log('Inserting sample data...');
  
  // Sample users
  const testUserPassword = bcrypt.hashSync('TestPass123!', 10);
  const adminPassword = bcrypt.hashSync('AdminPass123!', 10);
  
  db.run(`INSERT OR IGNORE INTO users (username, email, password, firstName, lastName) VALUES 
    ('testuser', 'test@example.com', '${testUserPassword}', 'Test', 'User'),
    ('admin', 'admin@example.com', '${adminPassword}', 'Admin', 'User')`, (err) => {
    if (err) {
      console.error('Error inserting users:', err.message);
    } else {
      console.log('Sample users inserted successfully');
    }
  });

  // Sample products
  db.run(`INSERT OR IGNORE INTO products (name, description, price, category) VALUES 
    ('Test Product 1', 'Description 1', 29.99, 'Electronics'),
    ('Test Product 2', 'Description 2', 49.99, 'Books')`, (err) => {
    if (err) {
      console.error('Error inserting products:', err.message);
    } else {
      console.log('Sample products inserted successfully');
    }
  });

  // Sample orders
  db.run(`INSERT OR IGNORE INTO orders (userId, productId, quantity, totalPrice) VALUES 
    (1, 1, 2, 59.98),
    (1, 2, 1, 49.99)`, (err) => {
    if (err) {
      console.error('Error inserting orders:', err.message);
    } else {
      console.log('Sample orders inserted successfully');
    }
  });

  // Verify data
  console.log('Verifying data...');
  
  db.get('SELECT COUNT(*) as count FROM users', (err, result) => {
    if (err) {
      console.error('Error counting users:', err.message);
    } else {
      console.log(`Users count: ${result.count}`);
    }
  });

  db.get('SELECT COUNT(*) as count FROM products', (err, result) => {
    if (err) {
      console.error('Error counting products:', err.message);
    } else {
      console.log(`Products count: ${result.count}`);
    }
  });

  db.get('SELECT COUNT(*) as count FROM orders', (err, result) => {
    if (err) {
      console.error('Error counting orders:', err.message);
    } else {
      console.log(`Orders count: ${result.count}`);
    }
  });
});

// Close database connection
setTimeout(() => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
      console.log('Database initialization completed successfully!');
    }
  });
}, 2000);
