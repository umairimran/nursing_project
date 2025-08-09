const mongoose = require('mongoose');
const Procedure = require('../models/Procedure');
const connectDB = require('../config/db');

// Load environment variables
require('dotenv').config();

async function checkProcedures() {
  try {
    await connectDB();
    
    const procedures = await Procedure.find();
    console.log(`Found ${procedures.length} procedures in database:`);
    
    procedures.forEach((proc, index) => {
      console.log(`\n--- Procedure ${index + 1}: ${proc.name} ---`);
      console.log('ID:', proc.id);
      console.log('Bed type:', proc.bed?.type);
      console.log('Bed rotation:', proc.bed?.rotation);
      
      // Convert MongoDB Map to plain object
      const positionsMap = proc.positions;
      const positionsObj = {};
      
      if (positionsMap) {
        // Convert Map to plain object
        for (let [key, value] of positionsMap) {
          positionsObj[key] = value;
        }
      }
      
      if (Object.keys(positionsObj).length > 0) {
        console.log('Available orientations:', Object.keys(positionsObj));
        
        // Check the first orientation's data
        const firstOrientation = Object.keys(positionsObj)[0];
        const positions = positionsObj[firstOrientation];
        
        console.log(`${firstOrientation} positions:`);
        if (positions.bed) {
          console.log(`  bed: (${positions.bed.x}, ${positions.bed.y}) ${positions.bed.width}x${positions.bed.height} rot:${positions.bed.rotation || 0}`);
        }
        if (positions.door) {
          console.log(`  door: (${positions.door.x}, ${positions.door.y}) ${positions.door.width}x${positions.door.height}`);
        }
        if (positions.anesthesia) {
          console.log(`  anesthesia: (${positions.anesthesia.x}, ${positions.anesthesia.y}) ${positions.anesthesia.width}x${positions.anesthesia.height}`);
        }
        console.log(`  equipment count: ${positions.equipment?.length || 0}`);
        
        if (positions.equipment && positions.equipment.length > 0) {
          positions.equipment.forEach((equip, i) => {
            console.log(`    equipment ${i}: (${equip.x}, ${equip.y}) ${equip.width}x${equip.height}`);
          });
        }
      } else {
        console.log('No position data found');
      }
    });
    
    mongoose.connection.close();
    console.log('\nDatabase connection closed.');
    
  } catch (error) {
    console.error('Error checking procedures:', error);
    mongoose.connection.close();
  }
}

checkProcedures(); 