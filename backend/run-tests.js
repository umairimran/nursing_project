#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');

console.log('🧪 Running API Tests for Nursing Layout Software...\n');

try {
  // Check if Jest is installed
  try {
    require.resolve('jest');
  } catch (e) {
    console.log('📦 Installing Jest and testing dependencies...');
    execSync('npm install --save-dev jest supertest', { stdio: 'inherit' });
  }

  // Run the tests
  console.log('🚀 Starting test execution...\n');
  execSync('npx jest tests/api.test.js --verbose --detectOpenHandles', { 
    stdio: 'inherit',
    cwd: __dirname 
  });

  console.log('\n✅ All tests completed successfully!');
  
} catch (error) {
  console.error('\n❌ Test execution failed:', error.message);
  process.exit(1);
} 