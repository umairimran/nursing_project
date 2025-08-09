const express = require('express');
const router = express.Router();
const equipmentTypeController = require('../controllers/equipmentTypeController');

// GET all equipment types
router.get('/', equipmentTypeController.getAllEquipmentTypes);

// GET equipment type by ID
router.get('/:id', equipmentTypeController.getEquipmentTypeById);

// POST create new equipment type
router.post('/', equipmentTypeController.createEquipmentType);

// PUT update equipment type
router.put('/:id', equipmentTypeController.updateEquipmentType);

// DELETE equipment type
router.delete('/:id', equipmentTypeController.deleteEquipmentType);

module.exports = router; 