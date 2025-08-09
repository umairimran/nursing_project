const mongoose = require('mongoose');
const Procedure = require('../models/Procedure');
const connectDB = require('../config/db');

// Load environment variables
require('dotenv').config();

// Room dimensions and coordinate system constants
const ROOM_WIDTH = 400;
const ROOM_HEIGHT = 400;
const ROOM_MARGIN = 20;

// Door orientation angles (in degrees)
const DOOR_ORIENTATIONS = {
  'North': 0,
  'East': 90,
  'South': 180,
  'West': 270
};

// Door positions for each orientation (on room walls)
const DOOR_POSITIONS = {
  'North': { x: 160, y: 10, width: 80, height: 10 },
  'East': { x: 380, y: 160, width: 10, height: 80 },
  'South': { x: 160, y: 380, width: 80, height: 10 },
  'West': { x: 10, y: 160, width: 10, height: 80 }
};

// Helper functions (copied from layoutEngine.ts)
function rotatePoint(x, y, angleDegrees) {
  const angleRadians = (angleDegrees * Math.PI) / 180;
  const cos = Math.cos(angleRadians);
  const sin = Math.sin(angleRadians);
  
  return {
    x: x * cos - y * sin,
    y: x * sin + y * cos
  };
}

function validatePosition(position) {
  if (!position || typeof position !== 'object') {
    return false;
  }
  
  const { x, y, width, height } = position;
  
  // Check if all required properties exist and are valid numbers
  return (
    typeof x === 'number' && !isNaN(x) && isFinite(x) &&
    typeof y === 'number' && !isNaN(y) && isFinite(y) &&
    typeof width === 'number' && !isNaN(width) && isFinite(width) && width > 0 &&
    typeof height === 'number' && !isNaN(height) && isFinite(height) && height > 0
  );
}

function clampToRoomBounds(position) {
  if (!validatePosition(position)) {
    console.log('  Warning: Invalid position data, using default values');
    return {
      x: ROOM_MARGIN,
      y: ROOM_MARGIN + 30,
      width: position?.width || 60,
      height: position?.height || 50,
      rotation: position?.rotation || 0
    };
  }
  
  return {
    ...position,
    x: Math.max(ROOM_MARGIN, Math.min(ROOM_WIDTH - ROOM_MARGIN - position.width, position.x)),
    y: Math.max(ROOM_MARGIN + 30, Math.min(ROOM_HEIGHT - ROOM_MARGIN - position.height, position.y))
  };
}

function toRelativePosition(position, bedCenter) {
  if (!validatePosition(position) || !bedCenter || typeof bedCenter.x !== 'number' || typeof bedCenter.y !== 'number') {
    console.log('  Warning: Invalid position or bed center, skipping transformation');
    return position;
  }
  
  return {
    ...position,
    x: position.x - bedCenter.x,
    y: position.y - bedCenter.y
  };
}

function toAbsolutePosition(relativePosition, bedCenter) {
  if (!validatePosition(relativePosition) || !bedCenter || typeof bedCenter.x !== 'number' || typeof bedCenter.y !== 'number') {
    console.log('  Warning: Invalid relative position or bed center, skipping transformation');
    return relativePosition;
  }
  
  return {
    ...relativePosition,
    x: relativePosition.x + bedCenter.x,
    y: relativePosition.y + bedCenter.y
  };
}

function transformPosition(position, fromOrientation, toOrientation, bedCenter) {
  if (!validatePosition(position)) {
    console.log('  Warning: Invalid position, skipping transformation');
    return clampToRoomBounds({
      x: ROOM_MARGIN,
      y: ROOM_MARGIN + 30,
      width: 60,
      height: 50,
      rotation: 0
    });
  }
  
  if (fromOrientation === toOrientation) {
    return { ...position };
  }
  
  if (!bedCenter || typeof bedCenter.x !== 'number' || typeof bedCenter.y !== 'number') {
    console.log('  Warning: Invalid bed center, using original position');
    return clampToRoomBounds(position);
  }
  
  const relativePos = toRelativePosition(position, bedCenter);
  
  const fromAngle = DOOR_ORIENTATIONS[fromOrientation] || 0;
  const toAngle = DOOR_ORIENTATIONS[toOrientation] || 0;
  const rotationAngle = toAngle - fromAngle;
  
  const rotatedPoint = rotatePoint(relativePos.x, relativePos.y, rotationAngle);
  
  // Validate the rotated point
  if (isNaN(rotatedPoint.x) || isNaN(rotatedPoint.y)) {
    console.log('  Warning: NaN detected in rotation, using original position');
    return clampToRoomBounds(position);
  }
  
  const newPosition = toAbsolutePosition({
    ...relativePos,
    x: rotatedPoint.x,
    y: rotatedPoint.y
  }, bedCenter);
  
  const newRotation = (position.rotation || 0) + rotationAngle;
  
  const clampedPosition = clampToRoomBounds({
    ...newPosition,
    rotation: newRotation % 360
  });
  
  // Final validation
  if (!validatePosition(clampedPosition)) {
    console.log('  Warning: Final position validation failed, using fallback');
    return {
      x: ROOM_MARGIN,
      y: ROOM_MARGIN + 30,
      width: position.width || 60,
      height: position.height || 50,
      rotation: 0
    };
  }
  
  return clampedPosition;
}

function getDoorPosition(orientation) {
  return { ...DOOR_POSITIONS[orientation] || DOOR_POSITIONS.North, rotation: 0 };
}

function generateAllOrientationPositions(referencePositions, referenceOrientation) {
  const allOrientations = ['North', 'East', 'South', 'West'];
  const result = {};
  
  // Validate bed position and calculate center
  if (!validatePosition(referencePositions.bed)) {
    console.log('  Warning: Invalid bed position, using default bed center');
    // Use a default bed center in the middle of the room
    var bedCenter = { x: ROOM_WIDTH / 2, y: ROOM_HEIGHT / 2 };
  } else {
    var bedCenter = {
      x: referencePositions.bed.x + referencePositions.bed.width / 2,
      y: referencePositions.bed.y + referencePositions.bed.height / 2
    };
  }
  
  console.log(`  Bed center: (${bedCenter.x}, ${bedCenter.y})`);
  
  allOrientations.forEach(orientation => {
    if (orientation === referenceOrientation) {
      result[orientation] = {
        ...referencePositions,
        door: getDoorPosition(orientation)
      };
    } else {
      result[orientation] = {
        door: getDoorPosition(orientation),
        anesthesia: transformPosition(referencePositions.anesthesia, referenceOrientation, orientation, bedCenter),
        bed: transformPosition(referencePositions.bed, referenceOrientation, orientation, bedCenter),
        equipment: referencePositions.equipment ? referencePositions.equipment.map(equipPos => 
          transformPosition(equipPos, referenceOrientation, orientation, bedCenter)
        ) : []
      };
    }
  });
  
  return result;
}

function fixPositionBounds(positions) {
  return {
    door: getDoorPosition('North'),
    anesthesia: positions.anesthesia ? clampToRoomBounds(positions.anesthesia) : {
      x: 150, y: 50, width: 100, height: 50, rotation: 0
    },
    bed: positions.bed ? clampToRoomBounds(positions.bed) : {
      x: 150, y: 150, width: 100, height: 200, rotation: 0
    },
    equipment: positions.equipment ? positions.equipment.map(equipPos => clampToRoomBounds(equipPos)) : []
  };
}

async function fixProcedureOrientations() {
  try {
    await connectDB();
    
    const procedures = await Procedure.find();
    console.log(`Found ${procedures.length} procedures to fix:`);
    
    let fixedCount = 0;
    
    for (const proc of procedures) {
      console.log(`\n--- Processing: ${proc.name} ---`);
      
      // Convert MongoDB Map to plain object
      const positionsMap = proc.positions;
      const positionsObj = {};
      
      if (positionsMap) {
        for (let [key, value] of positionsMap) {
          positionsObj[key] = value;
        }
      }
      
      if (Object.keys(positionsObj).length === 0) {
        console.log('  Skipping: No position data found');
        continue;
      }
      
      const existingOrientations = Object.keys(positionsObj);
      console.log(`  Existing orientations: ${existingOrientations.join(', ')}`);
      
      // Check if all orientations are present
      const allOrientations = ['North', 'East', 'South', 'West'];
      const missingOrientations = allOrientations.filter(o => !existingOrientations.includes(o));
      
      if (missingOrientations.length === 0) {
        console.log('  All orientations present, skipping...');
        continue;
      }
      
      console.log(`  Missing orientations: ${missingOrientations.join(', ')}`);
      
      // Use the first available orientation as reference
      const referenceOrientation = existingOrientations[0];
      const referencePositions = positionsObj[referenceOrientation];
      
      console.log(`  Using ${referenceOrientation} as reference`);
      
      // Fix boundary issues in reference positions
      const fixedReferencePositions = fixPositionBounds(referencePositions);
      
      // Generate all orientations
      const allOrientationPositions = generateAllOrientationPositions(fixedReferencePositions, referenceOrientation);
      
      // Update the procedure
      const updatedPositions = new Map();
      Object.keys(allOrientationPositions).forEach(orientation => {
        updatedPositions.set(orientation, allOrientationPositions[orientation]);
      });
      
      proc.positions = updatedPositions;
      
      try {
        await proc.save();
        console.log(`  ✅ Successfully updated ${proc.name}`);
        fixedCount++;
      } catch (error) {
        console.log(`  ❌ Error updating ${proc.name}:`, error.message);
      }
    }
    
    console.log(`\n🎉 Fixed ${fixedCount} procedures!`);
    mongoose.connection.close();
    
  } catch (error) {
    console.error('Error fixing procedures:', error);
    mongoose.connection.close();
  }
}

fixProcedureOrientations(); 