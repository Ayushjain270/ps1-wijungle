const mongoose = require('mongoose');

const demoRequestSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  employees: {
    type: String,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  interests: {
    endpoint: {
      type: Boolean,
      default: false
    },
    network: {
      type: Boolean,
      default: false
    },
    cloud: {
      type: Boolean,
      default: false
    },
    compliance: {
      type: Boolean,
      default: false
    }
  },
  status: {
    type: String,
    enum: ['pending', 'contacted', 'scheduled', 'completed', 'cancelled'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const DemoRequest = mongoose.model('DemoRequest', demoRequestSchema);

module.exports = DemoRequest;