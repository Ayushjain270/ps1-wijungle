const { check } = require('express-validator');

// Validation rules for demo request
exports.validateDemoRequest = [
  check('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ max: 50 })
    .withMessage('First name cannot exceed 50 characters'),
    
  check('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ max: 50 })
    .withMessage('Last name cannot exceed 50 characters'),
    
  check('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
    
  check('company')
    .trim()
    .notEmpty()
    .withMessage('Company name is required')
    .isLength({ max: 100 })
    .withMessage('Company name cannot exceed 100 characters'),
    
  check('employees')
    .optional()
    .isIn(['', '1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'])
    .withMessage('Please select a valid company size'),
    
  check('phone')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('Phone number cannot exceed 20 characters'),
    
  check('interests')
    .optional()
    .isObject()
    .withMessage('Interests must be an object'),
    
  check('interests.endpoint')
    .optional()
    .isBoolean()
    .withMessage('Endpoint interest must be a boolean'),
    
  check('interests.network')
    .optional()
    .isBoolean()
    .withMessage('Network interest must be a boolean'),
    
  check('interests.cloud')
    .optional()
    .isBoolean()
    .withMessage('Cloud interest must be a boolean'),
    
  check('interests.compliance')
    .optional()
    .isBoolean()
    .withMessage('Compliance interest must be a boolean')
];