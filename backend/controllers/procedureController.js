const Procedure = require('../models/Procedure');

// Get all procedures
exports.getAllProcedures = async (req, res) => {
  try {
    const procedures = await Procedure.find();
    res.json(procedures);
  } catch (error) {
    console.error('Error fetching procedures:', error);
    res.status(500).json({ error: 'Failed to fetch procedures' });
  }
};

// Get procedure by ID
exports.getProcedureById = async (req, res) => {
  try {
    const procedure = await Procedure.findOne({ id: req.params.id });
    
    if (!procedure) {
      return res.status(404).json({ error: 'Procedure not found' });
    }
    
    res.json(procedure);
  } catch (error) {
    console.error('Error fetching procedure:', error);
    res.status(500).json({ error: 'Failed to fetch procedure' });
  }
};

// Create a new procedure
exports.createProcedure = async (req, res) => {
  try {
    const newProcedure = req.body;
    
    // Generate a new ID if not provided
    if (!newProcedure.id) {
      newProcedure.id = Date.now().toString();
    }
    
    // Validate required fields
    if (!newProcedure.name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    
    // Ensure equipment_layout_by_door structure exists
    if (!newProcedure.equipment_layout_by_door) {
      newProcedure.equipment_layout_by_door = {
        north_left: [],
        north_right: []
      };
    }
    
    // Create new procedure document
    const procedure = new Procedure(newProcedure);
    const savedProcedure = await procedure.save();
    
    res.status(201).json(savedProcedure);
  } catch (error) {
    console.error('Error creating procedure:', error);
    res.status(500).json({ error: 'Failed to create procedure', details: error.message });
  }
};

// Update procedure
exports.updateProcedure = async (req, res) => {
  try {
    const updatedProcedure = req.body;
    
    console.log('Received procedure update:', JSON.stringify(updatedProcedure, null, 2));
    
    // Find the procedure first
    const existingProcedure = await Procedure.findOne({ id: req.params.id });
    
    if (!existingProcedure) {
      return res.status(404).json({ error: 'Procedure not found' });
    }
    
    // Update fields
    if (updatedProcedure.name) existingProcedure.name = updatedProcedure.name;
    
    // Update equipment layout by door
    if (updatedProcedure.equipment_layout_by_door) {
      if (updatedProcedure.equipment_layout_by_door.north_left) {
        existingProcedure.equipment_layout_by_door.north_left = updatedProcedure.equipment_layout_by_door.north_left;
      }
      if (updatedProcedure.equipment_layout_by_door.north_right) {
        existingProcedure.equipment_layout_by_door.north_right = updatedProcedure.equipment_layout_by_door.north_right;
      }
    }
    
    // Save the updated procedure
    await existingProcedure.save();
    
    res.json(existingProcedure);
  } catch (error) {
    console.error('Error updating procedure:', error);
    res.status(500).json({ error: 'Failed to update procedure', details: error.message });
  }
};

// Delete procedure
exports.deleteProcedure = async (req, res) => {
  try {
    const procedure = await Procedure.findOneAndDelete({ id: req.params.id });
    
    if (!procedure) {
      return res.status(404).json({ error: 'Procedure not found' });
    }
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting procedure:', error);
    res.status(500).json({ error: 'Failed to delete procedure' });
  }
};

// Get procedures by equipment type
exports.getProceduresByEquipmentType = async (req, res) => {
  try {
    const equipmentId = req.params.equipmentId;
    
    const procedures = await Procedure.find({
      $or: [
        { 'equipment_layout_by_door.north_left.equipment_id': equipmentId },
        { 'equipment_layout_by_door.north_right.equipment_id': equipmentId }
      ]
    });
    
    res.json(procedures);
  } catch (error) {
    console.error('Error fetching procedures by equipment type:', error);
    res.status(500).json({ error: 'Failed to fetch procedures by equipment type' });
  }
};

// Update equipment position in a procedure
exports.updateEquipmentPosition = async (req, res) => {
  try {
    const { procedureId, doorOrientation, equipmentId } = req.params;
    const { position, rotation } = req.body;
    
    const procedure = await Procedure.findOne({ id: procedureId });
    
    if (!procedure) {
      return res.status(404).json({ error: 'Procedure not found' });
    }
    
    // Find and update the equipment in the specified door orientation
    const equipmentLayout = procedure.equipment_layout_by_door[doorOrientation];
    if (!equipmentLayout) {
      return res.status(404).json({ error: 'Door orientation not found' });
    }
    
    const equipmentIndex = equipmentLayout.findIndex(eq => eq.equipment_id === equipmentId);
    if (equipmentIndex === -1) {
      return res.status(404).json({ error: 'Equipment not found in this orientation' });
    }
    
    // Update position and rotation
    equipmentLayout[equipmentIndex].position = position;
    if (rotation !== undefined) {
      equipmentLayout[equipmentIndex].rotation = rotation;
    }
    
    await procedure.save();
    
    res.json(equipmentLayout[equipmentIndex]);
  } catch (error) {
    console.error('Error updating equipment position:', error);
    res.status(500).json({ error: 'Failed to update equipment position' });
  }
}; 