// backend/scripts/invertDoorPositions.js

const mongoose = require('mongoose');
const connectDB = require('../config/db'); // This is your provided code
const Procedure = require('../models/Procedure');

const invertDoorPositions = async () => {
  try {
    console.log('🔁 Starting door position inversion for all procedures...');

    await connectDB(); // Connect using your reusable module

    const procedures = await Procedure.find({});
    console.log(`📄 Found ${procedures.length} procedures to process`);

    let updatedCount = 0;

    for (const procedure of procedures) {
      if (!procedure.positions || procedure.positions.size === 0) {
        console.log(`⚠️ Skipping "${procedure.name}" (id: ${procedure.id}) - no positions data`);
        continue;
      }

      const northLeft = procedure.positions.get('north-left');
      const northRight = procedure.positions.get('north-right');

      if (!northLeft || !northRight) {
        console.log(`⚠️ Skipping "${procedure.name}" - missing either 'north-left' or 'north-right'`);
        continue;
      }

      // Swap the positions
      procedure.positions.set('north-left', northRight);
      procedure.positions.set('north-right', northLeft);

      await procedure.save();
      updatedCount++;
      console.log(`✅ Updated "${procedure.name}"`);
    }

    console.log(`🎉 Done! Total procedures updated: ${updatedCount}`);
    mongoose.connection.close(); // Cleanly close the connection
    process.exit(0);
  } catch (error) {
    console.error('❌ Error inverting door positions:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

invertDoorPositions();
