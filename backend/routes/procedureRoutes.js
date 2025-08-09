const express = require('express');
const router = express.Router();
const procedureController = require('../controllers/procedureController');

// GET all procedures
router.get('/', procedureController.getAllProcedures);

// GET procedure by ID
router.get('/:id', procedureController.getProcedureById);

// GET procedures by equipment type
router.get('/equipment/:equipmentId', procedureController.getProceduresByEquipmentType);

// CREATE new procedure
router.post('/', procedureController.createProcedure);

// UPDATE procedure
router.put('/:id', procedureController.updateProcedure);

// UPDATE equipment position in procedure
router.put('/:procedureId/equipment/:doorOrientation/:equipmentId', procedureController.updateEquipmentPosition);

// DELETE procedure
router.delete('/:id', procedureController.deleteProcedure);

module.exports = router; 