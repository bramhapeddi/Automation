# API Testing Environment Setup

This document explains how to set up and use the API testing environment for Playwright tests.

## 🚀 Quick Start

### 1. Start the Complete Test Environment
```bash
npm run start:test-env
```

This command will:
- Initialize the test database
- Start the API server on port 3001
- Start the frontend server on port 3000
- Set up all necessary tables and sample data

### 2. Run API Tests
```bash
npm run test:api
```

### 3. Run All Tests
```bash
npm test
```

## 🔧 Manual Setup (Alternative)

If you prefer to start services individually:

### 1. Initialize Database
```bash
npm run init:db
```

### 2. Start API Server
```bash
npm run start:api
```

### 3. Start Frontend Server
```bash
npm start
```

## 📊 Database Schema

The test database includes the following tables:

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email
- `password` - Hashed password
- `firstName` - User's first name
- `lastName` - User's last name
- `createdAt` - Timestamp

### Products Table
- `id` - Primary key
- `name` - Product name
- `description` - Product description
- `price` - Product price
- `category` - Product category
- `createdAt` - Timestamp

### Orders Table
- `id` - Primary key
- `userId` - Foreign key to users
- `productId` - Foreign key to products
- `quantity` - Order quantity
- `totalPrice` - Total order price
- `status` - Order status
- `createdAt` - Timestamp

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `POST /api/users` - Create user
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/profile` - Get current user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/search` - Search products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (authenticated)

### Orders
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders/user/:userId` - Get user orders (authenticated)

### System
- `GET /api/health` - Health check
- `GET /api/system/stats` - System statistics (authenticated)
- `DELETE /api/test-data` - Clean up test data (test environment only)

## 🧪 Sample Test Data

The database is pre-populated with:

### Users
- **testuser** / TestPass123! - Regular test user
- **admin** / AdminPass123! - Admin user

### Products
- Test Product 1 ($29.99) - Electronics
- Test Product 2 ($49.99) - Books

### Orders
- Sample orders for testing

## 🔐 Authentication

Most API endpoints require authentication using JWT tokens:

1. **Login** to get a token:
   ```bash
   POST /api/auth/login
   {
     "username": "testuser",
     "password": "TestPass123!"
   }
   ```

2. **Use the token** in subsequent requests:
   ```bash
   Authorization: Bearer <your-jwt-token>
   ```

## 🧹 Test Data Cleanup

To clean up test data between test runs:

```bash
DELETE /api/test-data
Authorization: Bearer <token>
```

**Note**: This endpoint only works when `NODE_ENV=test`

## 🌐 Ports

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001
- **Database**: SQLite file (`test-database.db`)

## 📁 File Structure

```
├── api-server.js              # API server implementation
├── init-database.js           # Database initialization script
├── start-test-environment.js  # Startup script for all services
├── test-database.db           # SQLite database file (created automatically)
├── test.env                   # Environment variables for testing
└── tests/
    └── api/
        └── user-api.spec.ts   # API test examples
```

## 🚨 Troubleshooting

### Port Already in Use
If you get port conflicts:
```bash
# Kill existing processes
taskkill /f /im node.exe  # Windows
pkill -f node             # Linux/Mac
```

### Database Issues
If the database gets corrupted:
```bash
# Remove and reinitialize
rm test-database.db
npm run init:db
```

### API Tests Failing
1. Ensure the API server is running on port 3001
2. Check that the database is initialized
3. Verify JWT tokens are valid
4. Check network connectivity

## 🔄 Environment Variables

Key environment variables:

- `API_BASE_URL` - API server URL (default: http://localhost:3001)
- `NODE_ENV` - Environment (set to 'test' for testing)
- `JWT_SECRET` - Secret for JWT tokens
- `DB_DATABASE` - Database file path

## 📚 Additional Resources

- [Playwright API Testing Guide](https://playwright.dev/docs/api-testing)
- [Express.js Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [JWT Documentation](https://jwt.io/)
