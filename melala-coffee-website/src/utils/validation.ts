import { ContactFormData, OrderFormData } from '../types';

// Email validation regex pattern
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Ethiopian phone number validation (supports common formats)
const ETHIOPIAN_PHONE_PATTERN = /^(\+251|0)?[19]\d{8}$/;

// Validation result interface
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// Individual field validators
export function validateName(name: string): ValidationResult {
  const errors: string[] = [];
  
  if (!name.trim()) {
    errors.push('Name is required');
  } else if (name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  } else if (name.trim().length > 50) {
    errors.push('Name must be less than 50 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];
  
  if (!email.trim()) {
    errors.push('Email is required');
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.push('Please enter a valid email address');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validatePhone(phone: string): ValidationResult {
  const errors: string[] = [];
  
  if (!phone.trim()) {
    errors.push('Phone number is required');
  } else if (!ETHIOPIAN_PHONE_PATTERN.test(phone.trim().replace(/[\s-]/g, ''))) {
    errors.push('Please enter a valid Ethiopian phone number (e.g., 091 123 4567 or +251 911 234 567)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateMessage(message: string, minLength: number = 10): ValidationResult {
  const errors: string[] = [];
  
  if (!message.trim()) {
    errors.push('Message is required');
  } else if (message.trim().length < minLength) {
    errors.push(`Message must be at least ${minLength} characters long`);
  } else if (message.trim().length > 1000) {
    errors.push('Message must be less than 1000 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validatePickupTime(pickupTime: string): ValidationResult {
  const errors: string[] = [];
  
  if (!pickupTime.trim()) {
    errors.push('Pickup time is required');
  } else {
    try {
      // Parse the display format (e.g., "2:30 PM") into a proper date
      const now = new Date();
      const [time, period] = pickupTime.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      
      let hour24 = hours;
      if (period === 'PM' && hours !== 12) {
        hour24 = hours + 12;
      } else if (period === 'AM' && hours === 12) {
        hour24 = 0;
      }
      
      const selectedTime = new Date();
      selectedTime.setHours(hour24, minutes, 0, 0);
      
      // If the time is for today but already passed, assume it's for tomorrow
      if (selectedTime <= now) {
        selectedTime.setDate(selectedTime.getDate() + 1);
      }
      
      // Check if the time is within business hours (7 AM - 10 PM)
      if (hour24 < 7 || hour24 >= 22) {
        errors.push('Pickup time must be between 7:00 AM and 10:00 PM');
      }
      
      // Check if pickup time is at least 15 minutes from now
      const timeDifference = selectedTime.getTime() - now.getTime();
      const minPreparationTime = 15 * 60 * 1000; // 15 minutes in milliseconds
      
      if (timeDifference < minPreparationTime) {
        errors.push('Please allow at least 15 minutes for order preparation');
      }
    } catch (error) {
      errors.push('Invalid pickup time format');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Comprehensive form validators
export function validateContactForm(data: ContactFormData): ValidationResult {
  const allErrors: string[] = [];
  
  const nameValidation = validateName(data.name);
  const emailValidation = validateEmail(data.email);
  const phoneValidation = validatePhone(data.phone);
  const messageValidation = validateMessage(data.message);
  
  allErrors.push(...nameValidation.errors);
  allErrors.push(...emailValidation.errors);
  allErrors.push(...phoneValidation.errors);
  allErrors.push(...messageValidation.errors);
  
  // Validate message type
  if (!['inquiry', 'order', 'event'].includes(data.messageType)) {
    allErrors.push('Please select a valid message type');
  }
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
}

export function validateOrderForm(data: OrderFormData): ValidationResult {
  const allErrors: string[] = [];
  
  const nameValidation = validateName(data.name);
  const phoneValidation = validatePhone(data.phone);
  const pickupTimeValidation = validatePickupTime(data.pickupTime);
  const orderDetailsValidation = validateMessage(data.orderDetails, 5);
  
  allErrors.push(...nameValidation.errors);
  allErrors.push(...phoneValidation.errors);
  allErrors.push(...pickupTimeValidation.errors);
  allErrors.push(...orderDetailsValidation.errors);
  
  // Validate special instructions if provided
  if (data.specialInstructions && data.specialInstructions.trim().length > 500) {
    allErrors.push('Special instructions must be less than 500 characters');
  }
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  };
}

// Utility function to format Ethiopian phone numbers
export function formatEthiopianPhone(phone: string): string {
  const cleaned = phone.replace(/[\s-]/g, '');
  
  // Convert to display format (091 123 4567)
  if (cleaned.startsWith('+251')) {
    const withoutCountryCode = cleaned.substring(4);
    if (withoutCountryCode.length === 9) {
      return `0${withoutCountryCode.substring(0, 2)} ${withoutCountryCode.substring(2, 5)} ${withoutCountryCode.substring(5)}`;
    }
  } else if (cleaned.startsWith('0') && cleaned.length === 10) {
    return `${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6)}`;
  }
  
  return phone; // Return original if doesn't match expected format
}

// Utility function to sanitize user input
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/\s+/g, ' '); // Normalize whitespace
}