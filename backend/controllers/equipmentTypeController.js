const EquipmentType = require('../models/EquipmentType');

// Get all equipment types
exports.getAllEquipmentTypes = async (req, res) => {
  try {
    const equipmentTypes = await EquipmentType.find();
    res.json(equipmentTypes);
  } catch (error) {
    console.error('Error fetching equipment types:', error);
    res.status(500).json({ error: 'Failed to fetch equipment types' });
  }
};

// Get equipment type by ID
exports.getEquipmentTypeById = async (req, res) => {
  try {
    const equipmentType = await EquipmentType.findOne({ id: req.params.id });
    
    if (!equipmentType) {
      return res.status(404).json({ error: 'Equipment type not found' });
    }
    
    res.json(equipmentType);
  } catch (error) {
    console.error('Error fetching equipment type:', error);
    res.status(500).json({ error: 'Failed to fetch equipment type' });
  }
};

// Create a new equipment type
exports.createEquipmentType = async (req, res) => {
  try {
    const newEquipmentType = req.body;
    
    // Generate a new ID if not provided
    if (!newEquipmentType.id) {
      newEquipmentType.id = Date.now().toString();
    }
    
    // Create new equipment type document
    const equipmentType = new EquipmentType(newEquipmentType);
    const savedEquipmentType = await equipmentType.save();
    
    res.status(201).json(savedEquipmentType);
  } catch (error) {
    console.error('Error creating equipment type:', error);
    res.status(500).json({ error: 'Failed to create equipment type' });
  }
};

// Update equipment type
exports.updateEquipmentType = async (req, res) => {
  try {
    const updatedEquipmentType = req.body;
    
    // Find and update the equipment type
    const equipmentType = await EquipmentType.findOneAndUpdate(
      { id: req.params.id },
      updatedEquipmentType,
      { new: true, runValidators: true }
    );
    
    if (!equipmentType) {
      return res.status(404).json({ error: 'Equipment type not found' });
    }
    
    res.json(equipmentType);
  } catch (error) {
    console.error('Error updating equipment type:', error);
    res.status(500).json({ error: 'Failed to update equipment type' });
  }
};

// Delete equipment type
exports.deleteEquipmentType = async (req, res) => {
  try {
    const equipmentType = await EquipmentType.findOneAndDelete({ id: req.params.id });
    
    if (!equipmentType) {
      return res.status(404).json({ error: 'Equipment type not found' });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting equipment type:', error);
    res.status(500).json({ error: 'Failed to delete equipment type' });
  }
}; 