const request = require('supertest');
const app = require('./server');

// Test the procedures API
async function testProceduresAPI() {
  console.log('🧪 Testing Procedures API...\n');

  try {
    // Test 1: GET all procedures
    console.log('1️⃣ Testing GET /api/procedures');
    const getAllResponse = await request(app)
      .get('/api/procedures')
      .expect(200);
    
    console.log('✅ GET /api/procedures - Success');
    console.log(`   Found ${getAllResponse.body.length} procedures`);
    
    if (getAllResponse.body.length > 0) {
      console.log('   Procedures found:');
      getAllResponse.body.forEach(proc => {
        console.log(`   - ${proc.name} (ID: ${proc.id})`);
      });
    }

    // Test 2: GET specific procedure (if any exist)
    if (getAllResponse.body.length > 0) {
      const firstProcedure = getAllResponse.body[0];
      console.log(`\n2️⃣ Testing GET /api/procedures/${firstProcedure.id}`);
      
      const getOneResponse = await request(app)
        .get(`/api/procedures/${firstProcedure.id}`)
        .expect(200);
      
      console.log('✅ GET specific procedure - Success');
      console.log(`   Name: ${getOneResponse.body.name}`);
      console.log(`   Equipment in north_left: ${getOneResponse.body.equipment_layout_by_door.north_left.length}`);
      console.log(`   Equipment in north_right: ${getOneResponse.body.equipment_layout_by_door.north_right.length}`);
    }

    // Test 3: POST new procedure
    console.log('\n3️⃣ Testing POST /api/procedures');
    const newProcedure = {
      id: 'test_procedure_api',
      name: 'API Test Procedure',
      equipment_layout_by_door: {
        north_left: [
          {
            equipment_id: 2, // Standard OR Table
            position: { x: 300, y: 200 },
            rotation: 0,
            properties: {
              bedAngle: 15
            }
          }
        ],
        north_right: []
      }
    };

    const postResponse = await request(app)
      .post('/api/procedures')
      .send(newProcedure)
      .expect(201);
    
    console.log('✅ POST new procedure - Success');
    console.log(`   Created: ${postResponse.body.name} (ID: ${postResponse.body.id})`);

    // Test 4: GET the newly created procedure
    console.log('\n4️⃣ Testing GET /api/procedures/test_procedure_api');
    const getNewResponse = await request(app)
      .get('/api/procedures/test_procedure_api')
      .expect(200);
    
    console.log('✅ GET new procedure - Success');
    console.log(`   Name: ${getNewResponse.body.name}`);
    console.log(`   Equipment count: ${getNewResponse.body.equipment_layout_by_door.north_left.length}`);

    // Test 5: Test non-existent procedure
    console.log('\n5️⃣ Testing GET /api/procedures/non_existent');
    await request(app)
      .get('/api/procedures/non_existent')
      .expect(404);
    
    console.log('✅ GET non-existent procedure - Correctly returned 404');

    console.log('\n🎉 All API tests passed successfully!');

  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response body:', error.response.body);
    }
  }
}

// Run the tests
testProceduresAPI(); 