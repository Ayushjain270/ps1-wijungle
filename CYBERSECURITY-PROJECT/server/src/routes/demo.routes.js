const express = require('express');
const router = express.Router();
const demoController = require('../controllers/demo.controller');
const { validateDemoRequest } = require('../middleware/validation.middleware');

// POST /api/demo - Create a new demo request
router.post('/', validateDemoRequest, demoController.createDemoRequest);

// GET /api/demo - Get all demo requests
router.get('/', demoController.getAllDemoRequests);

// GET /api/demo/:id - Get a single demo request by ID
router.get('/:id', demoController.getDemoRequestById);

// PATCH /api/demo/:id - Update demo request status
router.patch('/:id', demoController.updateDemoRequestStatus);

// DELETE /api/demo/:id - Delete a demo request
router.delete('/:id', demoController.deleteDemoRequest);

module.exports = router;