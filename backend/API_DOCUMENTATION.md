# API Documentation

## Base URL
```
http://localhost:3001/api
```

## Equipment Types API

### Get All Equipment Types
```
GET /equipment-types
```
**Response:**
```json
[
  {
    "id": "1",
    "name": "C-arm / O-arm",
    "type": "equipment",
    "icon": "carm",
    "color": "#3182ce",
    "width": 60,
    "height": 50,
    "description": "Mobile C-arm or O-arm imaging device"
  }
]
```

### Get Equipment Type by ID
```
GET /equipment-types/:id
```
**Response:**
```json
{
  "id": "24",
  "name": "Hanna Table",
  "type": "bed",
  "icon": "bed",
  "color": "#fbb6ce",
  "width": 80,
  "height": 40,
  "description": "Hanna surgical table (bed)"
}
```

### Create Equipment Type
```
POST /equipment-types
```
**Request Body:**
```json
{
  "id": "28",
  "name": "New Equipment",
  "type": "equipment",
  "icon": "default",
  "color": "#ff0000",
  "width": 50,
  "height": 30,
  "description": "New equipment description"
}
```

### Update Equipment Type
```
PUT /equipment-types/:id
```
**Request Body:**
```json
{
  "name": "Updated Equipment Name",
  "color": "#00ff00"
}
```

### Delete Equipment Type
```
DELETE /equipment-types/:id
```
**Response:**
```json
{
  "success": true
}
```

## Procedures API

### Get All Procedures
```
GET /procedures
```
**Response:**
```json
[
  {
    "id": "1",
    "name": "Cardiac Surgery",
    "anesthesia": "general",
    "equipment_layout_by_door": {
      "north_left": [...],
      "north_right": [...]
    }
  }
]
```

### Get Procedure by ID
```
GET /procedures/:id
```
**Response:**
```json
{
  "id": "1",
  "name": "Cardiac Surgery",
  "anesthesia": "general",
  "equipment_layout_by_door": {
    "north_left": [
      {
        "equipment_id": "24",
        "position": { "x": 150, "y": 150 },
        "rotation": 45
      }
    ],
    "north_right": [...]
  }
}
```

### Get Procedures by Equipment Type
```
GET /procedures/equipment/:equipmentId
```
**Response:**
```json
[
  {
    "id": "1",
    "name": "Cardiac Surgery",
    "anesthesia": "general"
  }
]
```

### Create Procedure
```
POST /procedures
```
**Request Body:**
```json
{
  "id": "2",
  "name": "New Procedure",
  "anesthesia": "local",
  "equipment_layout_by_door": {
    "north_left": [
      {
        "equipment_id": "24",
        "position": { "x": 150, "y": 150 },
        "rotation": 0
      }
    ],
    "north_right": []
  }
}
```

### Update Procedure
```
PUT /procedures/:id
```
**Request Body:**
```json
{
  "name": "Updated Procedure Name",
  "anesthesia": "general",
  "equipment_layout_by_door": {
    "north_left": [...],
    "north_right": [...]
  }
}
```

### Update Equipment Position in Procedure
```
PUT /procedures/:procedureId/equipment/:doorOrientation/:equipmentId
```
**Request Body:**
```json
{
  "position": { "x": 200, "y": 200 },
  "rotation": 90
}
```

### Delete Procedure
```
DELETE /procedures/:id
```
**Response:**
```json
{
  "success": true
}
```

## Data Models

### Equipment Type Schema
```javascript
{
  id: String (required, unique),
  name: String (required, unique),
  type: String (enum: ['equipment', 'bed'], default: 'equipment'),
  icon: String (default: 'default'),
  color: String (required, default: '#a0aec0'),
  width: Number (required, default: 40),
  height: Number (required, default: 40),
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Procedure Schema
```javascript
{
  id: String (required, unique),
  name: String (required, unique),
  anesthesia: String (required),
  equipment_layout_by_door: {
    north_left: [
      {
        equipment_id: String (required),
        position: { x: Number, y: Number },
        rotation: Number (default: 0)
      }
    ],
    north_right: [...]
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Name and anesthesia are required"
}
```

### 404 Not Found
```json
{
  "error": "Procedure not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to create procedure",
  "details": "Error message details"
}
```

## Usage Examples

### 1. Seed Equipment Types
```bash
cd backend
node scripts/seedEquipmentTypes.js
```

### 2. Seed Sample Procedure
```bash
cd backend
node scripts/seedSampleProcedure.js
```

### 3. Test API Endpoints
```bash
# Get all equipment types
curl http://localhost:3001/api/equipment-types

# Get all procedures
curl http://localhost:3001/api/procedures

# Create a new procedure
curl -X POST http://localhost:3001/api/procedures \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Procedure",
    "anesthesia": "general",
    "equipment_layout_by_door": {
      "north_left": [],
      "north_right": []
    }
  }'
``` 