const mongoose = require('mongoose');
const Procedure = require('../models/Procedure');
const connectDB = require('../config/db');

const sampleProcedure = {
  id: '1',
  name: 'Cardiac Surgery',
  anesthesia: 'general',
  equipment_layout_by_door: {
    north_left: [
      {
        equipment_id: '24', // Hanna Table (bed)
        position: { x: 150, y: 150 },
        rotation: 45
      },
      {
        equipment_id: '1', // C-arm / O-arm
        position: { x: 285, y: 195 }
      },
      {
        equipment_id: '10', // Monitor Towers
        position: { x: 200, y: 100 }
      },
      {
        equipment_id: '16', // Back Table
        position: { x: 320, y: 250 }
      },
      {
        equipment_id: '7', // Nims
        position: { x: 250, y: 300 }
      }
    ],
    north_right: [
      {
        equipment_id: '24', // Hanna Table (bed) - mirrored
        position: { x: 570, y: 150 },
        rotation: 45
      },
      {
        equipment_id: '1', // C-arm / O-arm (mirrored)
        position: { x: 455, y: 195 }
      },
      {
        equipment_id: '10', // Monitor Towers (mirrored)
        position: { x: 560, y: 100 }
      },
      {
        equipment_id: '16', // Back Table (mirrored)
        position: { x: 430, y: 250 }
      },
      {
        equipment_id: '7', // Nims (mirrored)
        position: { x: 520, y: 300 }
      }
    ]
  }
};

async function seedSampleProcedure() {
  try {
    await connectDB();
    console.log('MongoDB connected...');

    // Delete existing procedure
    await Procedure.deleteOne({ id: sampleProcedure.id });
    console.log('Existing procedure cleared');

    // Create new procedure
    const procedure = new Procedure(sampleProcedure);
    await procedure.save();
    
    console.log('Sample procedure created successfully!');
    console.log('Procedure ID:', procedure.id);
    console.log('Equipment count (north_left):', procedure.equipment_layout_by_door.north_left.length);
    console.log('Equipment count (north_right):', procedure.equipment_layout_by_door.north_right.length);
    
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error:', error);
  }
}

seedSampleProcedure(); 