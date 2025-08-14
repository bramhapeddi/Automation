const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Playwright Test Environment...\n');

// Initialize database first
console.log('📊 Initializing test database...');
const initDb = spawn('node', ['init-database.js'], {
  stdio: 'inherit',
  cwd: __dirname
});

initDb.on('close', (code) => {
  if (code === 0) {
    console.log('\n✅ Database initialized successfully!\n');
    
    // Start API server
    console.log('🔌 Starting API server on port 3001...');
    const apiServer = spawn('node', ['api-server.js'], {
      stdio: 'inherit',
      cwd: __dirname,
      env: { ...process.env, NODE_ENV: 'test' }
    });

    // Start frontend server
    console.log('🌐 Starting frontend server on port 3000...');
    const frontendServer = spawn('npm', ['start'], {
      stdio: 'inherit',
      cwd: __dirname
    });

    // Handle process termination
    const cleanup = () => {
      console.log('\n🛑 Shutting down servers...');
      apiServer.kill();
      frontendServer.kill();
      process.exit(0);
    };

    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);

    // Handle server errors
    apiServer.on('error', (err) => {
      console.error('❌ API server error:', err);
    });

    frontendServer.on('error', (err) => {
      console.error('❌ Frontend server error:', err);
    });

    // Wait a bit for servers to start
    setTimeout(() => {
      console.log('\n🎉 Test environment is ready!');
      console.log('📱 Frontend: http://localhost:3000');
      console.log('🔌 API: http://localhost:3001');
      console.log('📊 Database: test-database.db');
      console.log('\n💡 Press Ctrl+C to stop all servers\n');
    }, 5000);

  } else {
    console.error('❌ Failed to initialize database');
    process.exit(1);
  }
});

initDb.on('error', (err) => {
  console.error('❌ Error initializing database:', err);
  process.exit(1);
});
