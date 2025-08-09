# 🧪 API Testing Guide for Procedures

This guide shows you how to test the procedures API using different methods.

## 🚀 Quick Start

### Prerequisites
1. Make sure your server is running:
   ```bash
   cd backend
   npm run dev
   ```

2. Seed your database with test data:
   ```bash
   npm run seed-equipment
   npm run seed-procedures
   ```

## 📋 Testing Methods

### Method 1: Automated Test Suite (Recommended)

Run the comprehensive test suite:
```bash
cd backend
npm test
```

### Method 2: Simple Test Script

Run the custom test script:
```bash
cd backend
node test-procedures.js
```

### Method 3: Manual Testing with cURL

#### Get All Procedures
```bash
curl -X GET http://localhost:3001/api/procedures
```

#### Get Specific Procedure
```bash
curl -X GET http://localhost:3001/api/procedures/perc_left_nephro
```

#### Create New Procedure
```bash
curl -X POST http://localhost:3001/api/procedures \
  -H "Content-Type: application/json" \
  -d '{
    "id": "test_procedure",
    "name": "Test Procedure",
    "equipment_layout_by_door": {
      "north_left": [
        {
          "equipment_id": 2,
          "position": {"x": 300, "y": 200},
          "rotation": 0,
          "properties": {"bedAngle": 15}
        }
      ],
      "north_right": []
    }
  }'
```

#### Update Procedure
```bash
curl -X PUT http://localhost:3001/api/procedures/perc_left_nephro \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Procedure Name"
  }'
```

#### Delete Procedure
```bash
curl -X DELETE http://localhost:3001/api/procedures/test_procedure
```

### Method 4: Using Postman/Insomnia

#### GET All Procedures
- **Method**: GET
- **URL**: `http://localhost:3001/api/procedures`
- **Headers**: None required

#### GET Specific Procedure
- **Method**: GET
- **URL**: `http://localhost:3001/api/procedures/perc_left_nephro`
- **Headers**: None required

#### POST New Procedure
- **Method**: POST
- **URL**: `http://localhost:3001/api/procedures`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "id": "cardiac_surgery",
  "name": "Cardiac Surgery",
  "equipment_layout_by_door": {
    "north_left": [
      {
        "equipment_id": 2,
        "position": {"x": 300, "y": 200},
        "rotation": 0,
        "properties": {"bedAngle": 15}
      },
      {
        "equipment_id": 5,
        "position": {"x": 100, "y": 180},
        "rotation": 0,
        "properties": {"anesthesiaSettings": {"gasFlow": "medium"}}
      }
    ],
    "north_right": []
  }
}
```

### Method 5: Browser Testing

Open your browser and navigate to:
- **All Procedures**: `http://localhost:3001/api/procedures`
- **Specific Procedure**: `http://localhost:3001/api/procedures/perc_left_nephro`

## 📊 Expected Responses

### GET /api/procedures (All Procedures)
```json
[
  {
    "id": "perc_left_nephro",
    "name": "Percutaneous Left Nephrolithotomy",
    "equipment_layout_by_door": {
      "north_left": [
        {
          "equipment_id": 2,
          "position": {"x": 300, "y": 200},
          "rotation": 0,
          "properties": {"bedAngle": 15}
        }
        // ... more equipment
      ],
      "north_right": [
        // ... mirrored equipment
      ]
    },
    "createdAt": "2025-07-23T10:00:00.000Z",
    "updatedAt": "2025-07-23T10:00:00.000Z"
  }
]
```

### GET /api/procedures/:id (Single Procedure)
```json
{
  "id": "perc_left_nephro",
  "name": "Percutaneous Left Nephrolithotomy",
  "equipment_layout_by_door": {
    "north_left": [...],
    "north_right": [...]
  },
  "createdAt": "2025-07-23T10:00:00.000Z",
  "updatedAt": "2025-07-23T10:00:00.000Z"
}
```

### POST /api/procedures (Create Procedure)
```json
{
  "id": "new_procedure",
  "name": "New Procedure",
  "equipment_layout_by_door": {
    "north_left": [...],
    "north_right": [...]
  },
  "createdAt": "2025-07-23T12:00:00.000Z",
  "updatedAt": "2025-07-23T12:00:00.000Z"
}
```

## 🔍 Troubleshooting

### Common Issues

1. **Server not running**
   ```bash
   # Start the server
   cd backend
   npm run dev
   ```

2. **Database not seeded**
   ```bash
   # Seed the database
   npm run seed-equipment
   npm run seed-procedures
   ```

3. **Port already in use**
   ```bash
   # Check what's using port 3001
   lsof -i :3001
   # Kill the process or change port in .env
   ```

4. **MongoDB not running**
   ```bash
   # Start MongoDB
   mongod
   ```

### Error Responses

#### 404 - Procedure Not Found
```json
{
  "error": "Procedure not found"
}
```

#### 400 - Bad Request
```json
{
  "error": "Name is required"
}
```

#### 500 - Server Error
```json
{
  "error": "Failed to fetch procedures"
}
```

## 🎯 Test Scenarios

### Scenario 1: Basic CRUD Operations
1. Create a new procedure
2. Get all procedures (should include the new one)
3. Get the specific procedure by ID
4. Update the procedure
5. Delete the procedure
6. Verify it's deleted

### Scenario 2: Equipment Layout Testing
1. Create procedure with complex equipment layout
2. Verify all equipment positions are correct
3. Test north_right auto-generation
4. Verify equipment properties are preserved

### Scenario 3: Error Handling
1. Try to get non-existent procedure (should return 404)
2. Try to create procedure without name (should return 400)
3. Try to create duplicate procedure ID (should return error)

## 📝 Notes

- All equipment IDs are now numerical (1-31)
- The API automatically generates `north_right` layout by mirroring `north_left`
- Equipment properties are preserved and can include bed angles, anesthesia settings, etc.
- All timestamps are automatically managed 