# API Tests for Nursing Layout Software

This directory contains comprehensive tests for the backend APIs of the Nursing Layout Software.

## 🧪 Test Coverage

### Equipment Types API (`/api/equipment-types`)
- ✅ **GET /** - Get all equipment types
- ✅ **GET /:id** - Get equipment type by ID
- ✅ **POST /** - Create new equipment type
- ✅ **PUT /:id** - Update equipment type
- ✅ **DELETE /:id** - Delete equipment type

### Procedures API (`/api/procedures`)
- ✅ **GET /** - Get all procedures
- ✅ **GET /:id** - Get procedure by ID
- ✅ **POST /** - Create new procedure
- ✅ **PUT /:id** - Update procedure
- ✅ **DELETE /:id** - Delete procedure
- ✅ **GET /equipment/:equipmentId** - Get procedures by equipment type

### Health Check API
- ✅ **GET /health** - Health status endpoint

### Error Handling
- ✅ Malformed JSON requests
- ✅ Invalid equipment type categories
- ✅ Non-existent resources (404 errors)
- ✅ Validation errors (400 errors)

## 🚀 Running Tests

### Prerequisites
- MongoDB running on `localhost:27017`
- Node.js and npm installed

### Quick Start
```bash
# Navigate to backend directory
cd backend

# Install dependencies (if not already done)
npm install

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npx jest tests/api.test.js

# Run with coverage report
npx jest tests/api.test.js --coverage
```

### Using the Test Runner Script
```bash
# Run the automated test runner
node run-tests.js
```

## 📊 Test Data

The tests use the following sample data:

### Equipment Types
- **Test Equipment**: General equipment with no special properties
- **Test Bed**: Bed equipment with rotation capability
- **Test Anesthesia Machine**: Anesthesia equipment with special settings

### Procedures
- **Test Procedure**: Sample procedure with equipment layouts for both door orientations

## 🔧 Test Configuration

### Database
- Tests use a separate test database: `plotmyor_test`
- Database is cleaned before each test
- Database is dropped after all tests complete

### Test Structure
- **beforeAll**: Connect to test database
- **afterAll**: Clean up and disconnect
- **beforeEach**: Clear all collections
- **describe blocks**: Group related tests
- **it blocks**: Individual test cases

## 📈 Coverage Report

After running tests, you can view the coverage report:
- **Text**: Printed to console
- **HTML**: Generated in `coverage/` directory
- **LCOV**: For CI/CD integration

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   ```bash
   # Ensure MongoDB is running
   mongod
   ```

2. **Port Already in Use**
   ```bash
   # Kill existing processes on port 3001
   lsof -ti:3001 | xargs kill -9
   ```

3. **Test Timeout**
   - Increase timeout in `jest.config.js`
   - Check MongoDB connection

4. **Permission Denied**
   ```bash
   # Make test runner executable
   chmod +x run-tests.js
   ```

### Debug Mode
```bash
# Run tests with debug output
DEBUG=* npm test

# Run specific test with console.log
npx jest tests/api.test.js --verbose --no-coverage
```

## 🔄 Continuous Integration

The tests are designed to work with CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Run API Tests
  run: |
    cd backend
    npm install
    npm test
```

## 📝 Adding New Tests

To add new tests:

1. Create test file in `tests/` directory
2. Follow naming convention: `*.test.js`
3. Import required modules and models
4. Use the same setup/teardown pattern
5. Run tests to ensure they pass

Example:
```javascript
describe('New Feature API', () => {
  it('should test new functionality', async () => {
    // Test implementation
  });
});
```

## 🎯 Test Best Practices

- ✅ Test both success and failure cases
- ✅ Test edge cases and validation
- ✅ Use descriptive test names
- ✅ Keep tests independent
- ✅ Clean up test data
- ✅ Test API response structure
- ✅ Verify database state changes 