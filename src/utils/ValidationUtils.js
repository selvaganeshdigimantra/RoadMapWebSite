// Validation utility functions for input fields

export const ValidationRules = {
  // Email validation
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address'
  },
  
  // Password validation
  password: {
    required: true,
    minLength: 6,
    message: 'Password must be at least 6 characters'
  },
  
  // Required field validation
  required: {
    required: true,
    message: 'This field is required'
  }
};

// Validation function
export const validateField = (value, rules) => {
  const errors = [];
  
  // Check if required
  if (rules.required && (!value || value.trim() === '')) {
    errors.push(rules.message || 'This field is required');
    return errors;
  }
  
  // Skip other validations if value is empty and not required
  if (!value || value.trim() === '') {
    return errors;
  }
  
  // Check minimum length
  if (rules.minLength && value.length < rules.minLength) {
    errors.push(`Minimum ${rules.minLength} characters required`);
  }
  
  // Check maximum length
  if (rules.maxLength && value.length > rules.maxLength) {
    errors.push(`Maximum ${rules.maxLength} characters allowed`);
  }
  
  // Check pattern
  if (rules.pattern && !rules.pattern.test(value)) {
    errors.push(rules.message || 'Invalid format');
  }
  
  return errors;
};

// Validate multiple fields
export const validateFields = (fields, validationRules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(fields).forEach(fieldName => {
    const fieldValue = fields[fieldName];
    const rules = validationRules[fieldName];
    
    if (rules) {
      const fieldErrors = validateField(fieldValue, rules);
      if (fieldErrors.length > 0) {
        errors[fieldName] = fieldErrors[0]; // Take first error
        isValid = false;
      }
    }
  });
  
  return { errors, isValid };
};

// Common validation messages
export const ValidationMessages = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PASSWORD: 'Password must be at least 6 characters',
  MIN_LENGTH: (min) => `Minimum ${min} characters required`,
  MAX_LENGTH: (max) => `Maximum ${max} characters allowed`
};

// Form validation schemas
export const FormValidationSchemas = {
  // Login form
  login: {
    email: ValidationRules.email,
    password: ValidationRules.password
  }
};

export default {
  ValidationRules,
  validateField,
  validateFields,
  ValidationMessages,
  FormValidationSchemas
};
