const mongoose = require('mongoose');

// Define Position Schema (just x,y coordinates)
const PositionSchema = new mongoose.Schema({
  x: {
    type: Number,
    required: true
  },
  y: {
    type: Number,
    required: true
  }
});

// Define Equipment Layout Schema - ALL items are equipment
const EquipmentLayoutSchema = new mongoose.Schema({
  equipment_id: {
    type: String,
    required: true
  },
  position: PositionSchema,
  // Rotation is available for all equipment, but primarily used by beds
  rotation: {
    type: Number,
    default: 0
  },
  // Additional properties for specific equipment types
  properties: {
    // For beds: patient position, bed angle, etc.
    bedAngle: {
      type: Number,
      default: 0
    },
    // For anesthesia: gas flow settings, etc.
    anesthesiaSettings: {
      type: Object,
      default: {}
    },
    // For monitors: display settings, etc.
    monitorSettings: {
      type: Object,
      default: {}
    }
  }
});

// Define Door Layout Schema
const DoorLayoutSchema = new mongoose.Schema({
  north_left: [EquipmentLayoutSchema],
  north_right: [EquipmentLayoutSchema]
});

// Define Procedure Schema
// ALL items are equipment: beds, anesthesia machines, monitors, tables, etc.
const ProcedureSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    unique: true
  },
  // All equipment layout by door orientation
  equipment_layout_by_door: DoorLayoutSchema,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
ProcedureSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Procedure', ProcedureSchema); 