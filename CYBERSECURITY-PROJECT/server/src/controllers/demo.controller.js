const DemoRequest = require('../models/demo.model');
const { validationResult } = require('express-validator');
const { sendDemoRequestNotification } = require('../utils/email.util');

// Create a new demo request
exports.createDemoRequest = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Create new demo request
    const newDemoRequest = new DemoRequest(req.body);
    
    // Save to database
    const savedRequest = await newDemoRequest.save();
    
    // Send notification email
    await sendDemoRequestNotification(savedRequest);
    
    res.status(201).json({
      success: true,
      message: 'Demo request submitted successfully',
      data: savedRequest
    });
  } catch (error) {
    console.error('Error creating demo request:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get all demo requests
exports.getAllDemoRequests = async (req, res) => {
  try {
    const demoRequests = await DemoRequest.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: demoRequests.length,
      data: demoRequests
    });
  } catch (error) {
    console.error('Error fetching demo requests:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get a single demo request by ID
exports.getDemoRequestById = async (req, res) => {
  try {
    const demoRequest = await DemoRequest.findById(req.params.id);
    
    if (!demoRequest) {
      return res.status(404).json({
        success: false,
        message: 'Demo request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: demoRequest
    });
  } catch (error) {
    console.error('Error fetching demo request:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Update demo request status
exports.updateDemoRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }
    
    const demoRequest = await DemoRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!demoRequest) {
      return res.status(404).json({
        success: false,
        message: 'Demo request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: demoRequest
    });
  } catch (error) {
    console.error('Error updating demo request:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Delete a demo request
exports.deleteDemoRequest = async (req, res) => {
  try {
    const demoRequest = await DemoRequest.findByIdAndDelete(req.params.id);
    
    if (!demoRequest) {
      return res.status(404).json({
        success: false,
        message: 'Demo request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Demo request deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting demo request:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};