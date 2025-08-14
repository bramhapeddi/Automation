const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.API_PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const dbPath = path.join(__dirname, 'test-database.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    firstName TEXT,
    lastName TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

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
  )`);

  // Insert sample data
  db.run(`INSERT OR IGNORE INTO users (username, email, password, firstName, lastName) VALUES 
    ('testuser', 'test@example.com', '${bcrypt.hashSync('TestPass123!', 10)}', 'Test', 'User'),
    ('admin', 'admin@example.com', '${bcrypt.hashSync('AdminPass123!', 10)}', 'Admin', 'User')`);

  db.run(`INSERT OR IGNORE INTO products (name, description, price, category) VALUES 
    ('Test Product 1', 'Description 1', 29.99, 'Electronics'),
    ('Test Product 2', 'Description 2', 49.99, 'Books')`);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Authentication endpoints
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { userId: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        }
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/refresh', authenticateToken, (req, res) => {
  const token = jwt.sign(
    { userId: req.user.userId, username: req.user.username },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  res.json({ token });
});

app.post('/api/auth/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// User management endpoints
app.post('/api/users', async (req, res) => {
  try {
    const { username, email, password, firstName, lastName } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ 
        errors: ['Username, email, and password are required'] 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        errors: ['Password must be at least 6 characters long'] 
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        errors: ['Invalid email format'] 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      'INSERT INTO users (username, email, password, firstName, lastName) VALUES (?, ?, ?, ?, ?)',
      [username, email, hashedPassword, firstName, lastName],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ errors: ['Username or email already exists'] });
          }
          return res.status(500).json({ error: 'Database error' });
        }

        res.status(201).json({
          id: this.lastID,
          username,
          email,
          firstName,
          lastName,
          createdAt: new Date().toISOString()
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/users', authenticateToken, (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  db.all(
    'SELECT id, username, email, firstName, lastName, createdAt FROM users LIMIT ? OFFSET ?',
    [limit, offset],
    (err, users) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(users);
    }
  );
});

app.get('/api/users/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.get(
    'SELECT id, username, email, firstName, lastName, createdAt FROM users WHERE id = ?',
    [id],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    }
  );
});

app.put('/api/users/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, email } = req.body;

  if (!firstName && !lastName && !email) {
    return res.status(400).json({ error: 'At least one field is required' });
  }

  const updates = [];
  const values = [];

  if (firstName) {
    updates.push('firstName = ?');
    values.push(firstName);
  }
  if (lastName) {
    updates.push('lastName = ?');
    values.push(lastName);
  }
  if (email) {
    updates.push('email = ?');
    values.push(email);
  }

  values.push(id);

  db.run(
    `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
    values,
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json({ message: 'User updated successfully' });
    }
  );
});

app.delete('/api/users/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  });
});

// User profile endpoint
app.get('/api/users/profile', authenticateToken, (req, res) => {
  db.get(
    'SELECT id, username, email, firstName, lastName, createdAt FROM users WHERE id = ?',
    [req.user.userId],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    }
  );
});

// Product endpoints
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', (err, products) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(products);
  });
});

app.get('/api/products/search', (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  db.all(
    'SELECT * FROM products WHERE name LIKE ? OR description LIKE ?',
    [`%${q}%`, `%${q}%`],
    (err, products) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(products);
    }
  );
});

app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });
});

app.post('/api/products', authenticateToken, (req, res) => {
  const { name, description, price, category } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  db.run(
    'INSERT INTO products (name, description, price, category) VALUES (?, ?, ?, ?)',
    [name, description, price, category],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({
        id: this.lastID,
        name,
        description,
        price,
        category,
        createdAt: new Date().toISOString()
      });
    }
  );
});

// Order endpoints
app.post('/api/orders', authenticateToken, (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.userId;

  if (!productId || !quantity) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }

  // Get product price
  db.get('SELECT price FROM products WHERE id = ?', [productId], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const totalPrice = product.price * quantity;

    db.run(
      'INSERT INTO orders (userId, productId, quantity, totalPrice) VALUES (?, ?, ?, ?)',
      [userId, productId, quantity, totalPrice],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({
          id: this.lastID,
          userId,
          productId,
          quantity,
          totalPrice,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
      }
    );
  });
});

app.get('/api/orders/user/:userId', authenticateToken, (req, res) => {
  const { userId } = req.params;

  if (req.user.userId != userId) {
    return res.status(403).json({ error: 'Access denied' });
  }

  db.all(
    'SELECT o.*, p.name as productName FROM orders o JOIN products p ON o.productId = p.id WHERE o.userId = ?',
    [userId],
    (err, orders) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(orders);
    }
  );
});

// System endpoints
app.get('/api/system/stats', authenticateToken, (req, res) => {
  db.get('SELECT COUNT(*) as userCount FROM users', (err, userResult) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    db.get('SELECT COUNT(*) as productCount FROM products', (err, productResult) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      db.get('SELECT COUNT(*) as orderCount FROM orders', (err, orderResult) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        res.json({
          users: userResult.userCount,
          products: productResult.productCount,
          orders: orderResult.orderCount,
          timestamp: new Date().toISOString()
        });
      });
    });
  });
});

// Test data cleanup endpoint
app.delete('/api/test-data', authenticateToken, (req, res) => {
  // Only allow in test environment
  if (process.env.NODE_ENV !== 'test') {
    return res.status(403).json({ error: 'Not allowed in production' });
  }

  db.run('DELETE FROM orders', (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    db.run('DELETE FROM products WHERE id > 2', (err) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      db.run('DELETE FROM users WHERE id > 2', (err) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        res.json({ message: 'Test data cleaned up successfully' });
      });
    });
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
  console.log(`Database: ${dbPath}`);
});

module.exports = { app, db };
