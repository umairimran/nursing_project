const mongoose = require('mongoose');

// Define Equipment Type Schema
// All items are equipment: beds, anesthesia machines, monitors, etc.
const EquipmentTypeSchema = new mongoose.Schema({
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
  // Equipment category - all are equipment but with different behaviors
  category: {
    type: String,
    enum: ['bed', 'anesthesia', 'monitor', 'equipment', 'table', 'cart', 'machine'],
    default: 'equipment'
  },
  // Special properties for different equipment types
  properties: {
    // For beds: rotation capability
    canRotate: {
      type: Boolean,
      default: false
    },
    // For anesthesia: special positioning rules
    isAnesthesia: {
      type: Boolean,
      default: false
    },
    // For beds: patient positioning
    isBed: {
      type: Boolean,
      default: false
    }
  },
  icon: {
    type: String,
    default: 'default'
  },
  color: {
    type: String,
    required: true,
    default: '#a0aec0'
  },
  width: {
    type: Number,
    required: true,
    default: 40
  },
  height: {
    type: Number,
    required: true,
    default: 40
  },
  description: {
    type: String
  },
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
EquipmentTypeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('EquipmentType', EquipmentTypeSchema); 