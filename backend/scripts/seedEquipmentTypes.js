const mongoose = require('mongoose');
const EquipmentType = require('../models/EquipmentType');
require('dotenv').config();

// MongoDB connection URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/plotmyor';

// Comprehensive equipment types data with NUMERICAL IDs
const equipmentTypes = [
  // ===== BEDS (Patient Positioning Equipment) =====
  {
    id: 1,
    name: 'Hanna Table',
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
    description: 'Hanna surgical table for orthopedic procedures'
  },
  {
    id: 2,
    name: 'Standard OR Table',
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
    description: 'Standard operating room table'
  },
  {
    id: 3,
    name: 'Vascular Table',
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
    description: 'Vascular surgical table for vascular procedures'
  },
  {
    id: 4,
    name: 'Beach Chair',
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
    description: 'Beach chair position for shoulder procedures'
  },

  // ===== ANESTHESIA EQUIPMENT =====
  {
    id: 5,
    name: 'Anesthesia Machine',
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
    description: 'Anesthesia delivery system'
  },
  {
    id: 6,
    name: 'Anesthesia Cart',
    category: 'anesthesia',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: true
    },
    icon: 'cart',
    color: '#E74C3C',
    width: 50,
    height: 70,
    description: 'Anesthesia supplies cart'
  },

  // ===== MONITORS =====
  {
    id: 7,
    name: 'Monitor Towers (Picture/TV)',
    category: 'monitor',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'monitor',
    color: '#27AE60',
    width: 40,
    height: 60,
    description: 'Monitor towers for video and imaging display'
  },
  {
    id: 8,
    name: 'Patient Monitor',
    category: 'monitor',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'monitor',
    color: '#27AE60',
    width: 40,
    height: 60,
    description: 'Patient vital signs monitor'
  },

  // ===== IMAGING EQUIPMENT =====
  {
    id: 9,
    name: 'C-arm / O-arm',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'carm',
    color: '#3182ce',
    width: 60,
    height: 50,
    description: 'Mobile C-arm or O-arm imaging device'
  },
  {
    id: 10,
    name: 'Brain Lab',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'brainlab',
    color: '#9f7aea',
    width: 50,
    height: 40,
    description: 'Brain Lab navigation system'
  },

  // ===== SURGICAL MACHINES =====
  {
    id: 11,
    name: 'Bovie',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'bovie',
    color: '#dd6b20',
    width: 30,
    height: 20,
    description: 'Electrosurgical unit (Bovie)'
  },
  {
    id: 12,
    name: 'Malis',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'malis',
    color: '#805ad5',
    width: 30,
    height: 20,
    description: 'Malis bipolar coagulator'
  },
  {
    id: 13,
    name: 'Aquamantys',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'aquamantys',
    color: '#63b3ed',
    width: 30,
    height: 20,
    description: 'Aquamantys bipolar sealer'
  },
  {
    id: 14,
    name: 'Dornach / Suction',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'suction',
    color: '#ed8936',
    width: 30,
    height: 20,
    description: 'Dornach or suction device'
  },
  {
    id: 15,
    name: 'Insufflator',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'insufflator',
    color: '#ecc94b',
    width: 30,
    height: 20,
    description: 'Insufflator for laparoscopic procedures'
  },
  {
    id: 16,
    name: 'Arthroscopy Pump',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'pump',
    color: '#48bb78',
    width: 30,
    height: 20,
    description: 'Pump for arthroscopy procedures'
  },
  {
    id: 17,
    name: 'Endoscrub',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'endoscrub',
    color: '#a0aec0',
    width: 30,
    height: 20,
    description: 'Endoscrub cleaning system'
  },

  // ===== DRILLS =====
  {
    id: 18,
    name: 'Midas',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'drill',
    color: '#38a169',
    width: 30,
    height: 20,
    description: 'Midas Rex drill system'
  },
  {
    id: 19,
    name: 'Meistro Drill',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'drill',
    color: '#e53e3e',
    width: 30,
    height: 20,
    description: 'Meistro surgical drill'
  },
  {
    id: 20,
    name: 'Core Drill',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'drill',
    color: '#718096',
    width: 30,
    height: 20,
    description: 'Core surgical drill'
  },
  {
    id: 21,
    name: 'Drill Box',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'drillbox',
    color: '#38b2ac',
    width: 30,
    height: 20,
    description: 'Box for surgical drills'
  },

  // ===== SPECIALIZED EQUIPMENT =====
  {
    id: 22,
    name: 'Nims',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'nims',
    color: '#f6ad55',
    width: 30,
    height: 20,
    description: 'Nerve integrity monitoring system (NIMS)'
  },
  {
    id: 23,
    name: 'Sonopet',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'sonopet',
    color: '#c05621',
    width: 30,
    height: 20,
    description: 'Sonopet ultrasonic aspirator'
  },
  {
    id: 24,
    name: 'Microscope',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'microscope',
    color: '#718096',
    width: 40,
    height: 30,
    description: 'Surgical microscope'
  },
  {
    id: 25,
    name: 'Camera',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'camera',
    color: '#f56565',
    width: 30,
    height: 20,
    description: 'Surgical camera'
  },
  {
    id: 26,
    name: 'Shaver',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'shaver',
    color: '#68d391',
    width: 30,
    height: 20,
    description: 'Surgical shaver device'
  },
  {
    id: 27,
    name: 'Fluid Warmer',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'warmer',
    color: '#e53e3e',
    width: 30,
    height: 20,
    description: 'Fluid warming device'
  },

  // ===== VIDEO & LIGHTING =====
  {
    id: 28,
    name: 'Video Monitor Feed Inputs',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'video',
    color: '#f687b3',
    width: 30,
    height: 20,
    description: 'Video monitor feed input system'
  },

  // ===== TABLES & STANDS =====
  {
    id: 29,
    name: 'Back Table',
    category: 'table',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'table',
    color: '#b7791f',
    width: 50,
    height: 40,
    description: 'Back table for instruments'
  },
  {
    id: 30,
    name: 'Mayo Stand',
    category: 'table',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'stand',
    color: '#2b6cb0',
    width: 40,
    height: 30,
    description: 'Mayo stand for instruments'
  },

  // ===== LITHOTRIPSY =====
  {
    id: 31,
    name: 'Lithotripsy Machine',
    category: 'machine',
    properties: {
      canRotate: false,
      isBed: false,
      isAnesthesia: false
    },
    icon: 'lithotripsy',
    color: '#805ad5',
    width: 40,
    height: 30,
    description: 'Lithotripsy machine for kidney stone procedures'
  }
];

// Connect to MongoDB and seed data
async function seedEquipmentTypes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing equipment types
    await EquipmentType.deleteMany({});
    console.log('Cleared existing equipment types');
    
    // Insert new equipment types
    const result = await EquipmentType.insertMany(equipmentTypes);
    console.log(`Successfully seeded ${result.length} equipment types`);
    
    // Display the seeded data by category
    console.log('\n📋 Seeded Equipment Types by Category:');
    
    const categories = {};
    result.forEach(equipment => {
      if (!categories[equipment.category]) {
        categories[equipment.category] = [];
      }
      categories[equipment.category].push(equipment);
    });
    
    Object.keys(categories).forEach(category => {
      console.log(`\n🏥 ${category.toUpperCase()} (${categories[category].length} items):`);
      categories[category].forEach(equipment => {
        const rotationStatus = equipment.properties.canRotate ? '🔄 Rotatable' : '📍 Fixed';
        console.log(`  • ID ${equipment.id}: ${equipment.name} - ${rotationStatus}`);
      });
    });
    
    // Summary
    console.log('\n📊 Summary:');
    console.log(`Total Equipment Types: ${result.length}`);
    console.log(`Beds (Rotatable): ${categories.bed?.length || 0}`);
    console.log(`Anesthesia Equipment: ${categories.anesthesia?.length || 0}`);
    console.log(`Monitors: ${categories.monitor?.length || 0}`);
    console.log(`Machines: ${categories.machine?.length || 0}`);
    console.log(`Tables: ${categories.table?.length || 0}`);
    
    // Show key equipment IDs for reference
    console.log('\n�� Key Equipment IDs:');
    console.log('Standard OR Table: ID 2');
    console.log('Anesthesia Machine: ID 5');
    console.log('Anesthesia Cart: ID 6');
    console.log('Patient Monitor: ID 8');
    console.log('C-arm / O-arm: ID 9');
    console.log('Lithotripsy Machine: ID 31');
    console.log('Back Table: ID 29');
    console.log('Mayo Stand: ID 30');
    
    mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    
  } catch (error) {
    console.error('❌ Error seeding equipment types:', error);
    process.exit(1);
  }
}

// Run the seeding function
seedEquipmentTypes();