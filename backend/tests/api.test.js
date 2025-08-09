const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server'); // Import the Express app
const Procedure = require('../models/Procedure');
const EquipmentType = require('../models/EquipmentType');
require('dotenv').config();

// MongoDB connection URI for testing
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/plotmyor_test';

// Test data
const testEquipmentType = {
  id: 'test_equipment_1',
  name: 'Test Equipment',
  category: 'equipment',
  properties: {
    canRotate: false,
    isBed: false,
    isAnesthesia: false
  },
  icon: 'test-icon',
  color: '#FF0000',
  width: 50,
  height: 50,
  description: 'Test equipment for testing'
};

const testBedEquipmentType = {
  id: 'test_bed_1',
  name: 'Test Bed',
  category: 'bed',
  properties: {
    canRotate: true,
    isBed: true,
    isAnesthesia: false
  },
  icon: 'bed',
  color: '#4A90E2',
  width: 80,
  height: 120,
  description: 'Test bed for testing'
};

const testAnesthesiaEquipmentType = {
  id: 'test_anesthesia_1',
  name: 'Test Anesthesia Machine',
  category: 'anesthesia',
  properties: {
    canRotate: false,
    isBed: false,
    isAnesthesia: true
  },
  icon: 'anesthesia',
  color: '#E74C3C',
  width: 60,
  height: 80,
  description: 'Test anesthesia machine'
};

const testProcedure = {
  id: 'test_procedure_1',
  name: 'Test Procedure',
  equipment_layout_by_door: {
    north_left: [
      {
        equipment_id: 'test_bed_1',
        position: { x: 100, y: 200 },
        rotation: 0,
        properties: {
          bedAngle: 0,
          anesthesiaSettings: {},
          monitorSettings: {}
        }
      }
    ],
    north_right: [
      {
        equipment_id: 'test_anesthesia_1',
        position: { x: 300, y: 150 },
        rotation: 0,
        properties: {
          bedAngle: 0,
          anesthesiaSettings: { gasFlow: '2L/min' },
          monitorSettings: {}
        }
      }
    ]
  }
};

// Setup and teardown
beforeAll(async () => {
  // Connect to test database
  await mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterAll(async () => {
  // Clean up and disconnect
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

beforeEach(async () => {
  // Clear all collections before each test
  await Procedure.deleteMany({});
  await EquipmentType.deleteMany({});
});

describe('Equipment Types API', () => {
  describe('GET /api/equipment-types', () => {
    it('should return empty array when no equipment types exist', async () => {
      const response = await request(app)
        .get('/api/equipment-types')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return all equipment types', async () => {
      // Create test equipment types
      await EquipmentType.create([testEquipmentType, testBedEquipmentType]);

      const response = await request(app)
        .get('/api/equipment-types')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].name).toBe(testEquipmentType.name);
      expect(response.body[1].name).toBe(testBedEquipmentType.name);
    });
  });

  describe('GET /api/equipment-types/:id', () => {
    it('should return equipment type by ID', async () => {
      const equipmentType = await EquipmentType.create(testEquipmentType);

      const response = await request(app)
        .get(`/api/equipment-types/${testEquipmentType.id}`)
        .expect(200);

      expect(response.body.id).toBe(testEquipmentType.id);
      expect(response.body.name).toBe(testEquipmentType.name);
      expect(response.body.category).toBe(testEquipmentType.category);
    });

    it('should return 404 for non-existent equipment type', async () => {
      const response = await request(app)
        .get('/api/equipment-types/non_existent_id')
        .expect(404);

      expect(response.body.error).toBe('Equipment type not found');
    });
  });

  describe('POST /api/equipment-types', () => {
    it('should create new equipment type', async () => {
      const response = await request(app)
        .post('/api/equipment-types')
        .send(testEquipmentType)
        .expect(201);

      expect(response.body.id).toBe(testEquipmentType.id);
      expect(response.body.name).toBe(testEquipmentType.name);
      expect(response.body.category).toBe(testEquipmentType.category);
      expect(response.body.properties.canRotate).toBe(false);
      expect(response.body.properties.isBed).toBe(false);
      expect(response.body.properties.isAnesthesia).toBe(false);
    });

    it('should create bed equipment type with rotation capability', async () => {
      const response = await request(app)
        .post('/api/equipment-types')
        .send(testBedEquipmentType)
        .expect(201);

      expect(response.body.category).toBe('bed');
      expect(response.body.properties.canRotate).toBe(true);
      expect(response.body.properties.isBed).toBe(true);
    });

    it('should create anesthesia equipment type', async () => {
      const response = await request(app)
        .post('/api/equipment-types')
        .send(testAnesthesiaEquipmentType)
        .expect(201);

      expect(response.body.category).toBe('anesthesia');
      expect(response.body.properties.isAnesthesia).toBe(true);
    });

    it('should generate ID if not provided', async () => {
      const equipmentTypeWithoutId = { ...testEquipmentType };
      delete equipmentTypeWithoutId.id;

      const response = await request(app)
        .post('/api/equipment-types')
        .send(equipmentTypeWithoutId)
        .expect(201);

      expect(response.body.id).toBeDefined();
      expect(response.body.name).toBe(testEquipmentType.name);
    });
  });

  describe('PUT /api/equipment-types/:id', () => {
    it('should update equipment type', async () => {
      await EquipmentType.create(testEquipmentType);

      const updatedData = {
        ...testEquipmentType,
        name: 'Updated Test Equipment',
        color: '#00FF00'
      };

      const response = await request(app)
        .put(`/api/equipment-types/${testEquipmentType.id}`)
        .send(updatedData)
        .expect(200);

      expect(response.body.name).toBe('Updated Test Equipment');
      expect(response.body.color).toBe('#00FF00');
    });

    it('should return 404 for non-existent equipment type', async () => {
      const response = await request(app)
        .put('/api/equipment-types/non_existent_id')
        .send(testEquipmentType)
        .expect(404);

      expect(response.body.error).toBe('Equipment type not found');
    });
  });

  describe('DELETE /api/equipment-types/:id', () => {
    it('should delete equipment type', async () => {
      await EquipmentType.create(testEquipmentType);

      const response = await request(app)
        .delete(`/api/equipment-types/${testEquipmentType.id}`)
        .expect(200);

      expect(response.body.success).toBe(true);

      // Verify it's actually deleted
      const getResponse = await request(app)
        .get(`/api/equipment-types/${testEquipmentType.id}`)
        .expect(404);
    });

    it('should return 404 for non-existent equipment type', async () => {
      const response = await request(app)
        .delete('/api/equipment-types/non_existent_id')
        .expect(404);

      expect(response.body.error).toBe('Equipment type not found');
    });
  });
});

describe('Procedures API', () => {
  describe('GET /api/procedures', () => {
    it('should return empty array when no procedures exist', async () => {
      const response = await request(app)
        .get('/api/procedures')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return all procedures', async () => {
      await Procedure.create(testProcedure);

      const response = await request(app)
        .get('/api/procedures')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].name).toBe(testProcedure.name);
      expect(response.body[0].equipment_layout_by_door).toBeDefined();
    });
  });

  describe('GET /api/procedures/:id', () => {
    it('should return procedure by ID', async () => {
      await Procedure.create(testProcedure);

      const response = await request(app)
        .get(`/api/procedures/${testProcedure.id}`)
        .expect(200);

      expect(response.body.id).toBe(testProcedure.id);
      expect(response.body.name).toBe(testProcedure.name);
      expect(response.body.equipment_layout_by_door.north_left).toHaveLength(1);
      expect(response.body.equipment_layout_by_door.north_right).toHaveLength(1);
    });

    it('should return 404 for non-existent procedure', async () => {
      const response = await request(app)
        .get('/api/procedures/non_existent_id')
        .expect(404);

      expect(response.body.error).toBe('Procedure not found');
    });
  });

  describe('POST /api/procedures', () => {
    it('should create new procedure', async () => {
      const response = await request(app)
        .post('/api/procedures')
        .send(testProcedure)
        .expect(201);

      expect(response.body.id).toBe(testProcedure.id);
      expect(response.body.name).toBe(testProcedure.name);
      expect(response.body.equipment_layout_by_door.north_left).toHaveLength(1);
      expect(response.body.equipment_layout_by_door.north_right).toHaveLength(1);
    });

    it('should create procedure with minimal data', async () => {
      const minimalProcedure = {
        id: 'minimal_procedure',
        name: 'Minimal Procedure'
      };

      const response = await request(app)
        .post('/api/procedures')
        .send(minimalProcedure)
        .expect(201);

      expect(response.body.name).toBe('Minimal Procedure');
      expect(response.body.equipment_layout_by_door.north_left).toEqual([]);
      expect(response.body.equipment_layout_by_door.north_right).toEqual([]);
    });

    it('should generate ID if not provided', async () => {
      const procedureWithoutId = { ...testProcedure };
      delete procedureWithoutId.id;

      const response = await request(app)
        .post('/api/procedures')
        .send(procedureWithoutId)
        .expect(201);

      expect(response.body.id).toBeDefined();
      expect(response.body.name).toBe(testProcedure.name);
    });

    it('should return 400 if name is missing', async () => {
      const invalidProcedure = { id: 'test' };

      const response = await request(app)
        .post('/api/procedures')
        .send(invalidProcedure)
        .expect(400);

      expect(response.body.error).toBe('Name is required');
    });
  });

  describe('PUT /api/procedures/:id', () => {
    it('should update procedure', async () => {
      await Procedure.create(testProcedure);

      const updatedProcedure = {
        ...testProcedure,
        name: 'Updated Test Procedure',
        equipment_layout_by_door: {
          north_left: [
            {
              equipment_id: 'test_bed_1',
              position: { x: 150, y: 250 },
              rotation: 45,
              properties: {
                bedAngle: 15,
                anesthesiaSettings: {},
                monitorSettings: {}
              }
            }
          ],
          north_right: []
        }
      };

      const response = await request(app)
        .put(`/api/procedures/${testProcedure.id}`)
        .send(updatedProcedure)
        .expect(200);

      expect(response.body.name).toBe('Updated Test Procedure');
      expect(response.body.equipment_layout_by_door.north_left[0].rotation).toBe(45);
      expect(response.body.equipment_layout_by_door.north_left[0].properties.bedAngle).toBe(15);
      expect(response.body.equipment_layout_by_door.north_right).toHaveLength(0);
    });

    it('should return 404 for non-existent procedure', async () => {
      const response = await request(app)
        .put('/api/procedures/non_existent_id')
        .send(testProcedure)
        .expect(404);

      expect(response.body.error).toBe('Procedure not found');
    });
  });

  describe('DELETE /api/procedures/:id', () => {
    it('should delete procedure', async () => {
      await Procedure.create(testProcedure);

      const response = await request(app)
        .delete(`/api/procedures/${testProcedure.id}`)
        .expect(200);

      expect(response.body.success).toBe(true);

      // Verify it's actually deleted
      const getResponse = await request(app)
        .get(`/api/procedures/${testProcedure.id}`)
        .expect(404);
    });

    it('should return 404 for non-existent procedure', async () => {
      const response = await request(app)
        .delete('/api/procedures/non_existent_id')
        .expect(404);

      expect(response.body.error).toBe('Procedure not found');
    });
  });

  describe('GET /api/procedures/equipment/:equipmentId', () => {
    it('should return procedures containing specific equipment', async () => {
      await Procedure.create(testProcedure);

      const response = await request(app)
        .get(`/api/procedures/equipment/test_bed_1`)
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].name).toBe(testProcedure.name);
    });

    it('should return empty array for non-existent equipment', async () => {
      const response = await request(app)
        .get('/api/procedures/equipment/non_existent_equipment')
        .expect(200);

      expect(response.body).toEqual([]);
    });
  });
});

describe('Health Check API', () => {
  it('should return health status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body.status).toBe('ok');
    expect(response.body.message).toBe('Server is running');
  });
});

describe('Error Handling', () => {
  it('should handle malformed JSON', async () => {
    const response = await request(app)
      .post('/api/procedures')
      .set('Content-Type', 'application/json')
      .send('invalid json')
      .expect(400);
  });

  it('should handle invalid equipment type category', async () => {
    const invalidEquipmentType = {
      ...testEquipmentType,
      category: 'invalid_category'
    };

    const response = await request(app)
      .post('/api/equipment-types')
      .send(invalidEquipmentType)
      .expect(500);
  });
}); 